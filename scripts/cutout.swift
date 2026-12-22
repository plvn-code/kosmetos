// swift cutout.swift <in.jpg> <out.png> [keepEdgeInstances=0]
// macOS Vision foreground instance mask → transparent PNG. Instances touching the image border (hands, arms)
// are dropped unless they are the only ones.
import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
let inURL = URL(fileURLWithPath: args[1]), outURL = URL(fileURLWithPath: args[2])
let keepEdge = args.count > 3 && args[3] == "1"
guard let ci = CIImage(contentsOf: inURL) else { print("bad image"); exit(1) }
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let res = req.results?.first else { print("no foreground"); exit(2) }
let all = res.allInstances
var keep = IndexSet()
// instance label map to test border contact
let labels = res.instanceMask
CVPixelBufferLockBaseAddress(labels, .readOnly)
let w = CVPixelBufferGetWidth(labels), h = CVPixelBufferGetHeight(labels), bpr = CVPixelBufferGetBytesPerRow(labels)
let base = CVPixelBufferGetBaseAddress(labels)!.assumingMemoryBound(to: UInt8.self)
var edgeCount = [Int: Int](), area = [Int: Int]()
for y in 0..<h { for x in 0..<w {
  let v = Int(base[y * bpr + x]); if v == 0 { continue }
  area[v, default: 0] += 1
  if x < 2 || y < 2 || x >= w - 2 || y >= h - 2 { edgeCount[v, default: 0] += 1 }
}}
CVPixelBufferUnlockBaseAddress(labels, .readOnly)
for i in all {
  let e = edgeCount[i] ?? 0
  if keepEdge || e < 40 { keep.insert(i) }
}
if keep.isEmpty { keep = all }
let mask = try res.generateScaledMaskForImage(forInstances: keep, from: handler)
var maskCI = CIImage(cvPixelBuffer: mask)
// subtract hands / arms: person segmentation (accurate), dilated a little, removed from the foreground mask
if args.count > 4 && args[4] == "nohand" {
  let pr = VNGeneratePersonSegmentationRequest()
  pr.qualityLevel = .accurate
  pr.outputPixelFormat = kCVPixelFormatType_OneComponent8
  try handler.perform([pr])
  if let pm = pr.results?.first?.pixelBuffer {
    var person = CIImage(cvPixelBuffer: pm)
    let sx = ci.extent.width / person.extent.width, sy = ci.extent.height / person.extent.height
    person = person.transformed(by: CGAffineTransform(scaleX: sx, y: sy))
      .applyingFilter("CIMorphologyMaximum", parameters: ["inputRadius": 6]).cropped(to: ci.extent)
    let inv = person.applyingFilter("CIColorInvert")
    maskCI = maskCI.applyingFilter("CIMultiplyCompositing", parameters: [kCIInputBackgroundImageKey: inv]).cropped(to: ci.extent)
  }
}
let out = ci.applyingFilter("CIBlendWithMask", parameters: [kCIInputBackgroundImageKey: CIImage.empty(), kCIInputMaskImageKey: maskCI])
let ctx = CIContext()
try ctx.writePNGRepresentation(of: out, to: outURL, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("ok instances=\(all.count) kept=\(keep.count) edge=\(edgeCount)")
