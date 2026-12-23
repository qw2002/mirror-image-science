// Makes QR codes and reads each one back. Usage: swift qr.swift OUTDIR name=url ...
import CoreImage
import Foundation
let a = Array(CommandLine.arguments.dropFirst()), ctx = CIContext()
for pair in a.dropFirst() {
  let i = pair.firstIndex(of: "=")!, name = String(pair[..<i]), url = String(pair[pair.index(after: i)...])
  let f = CIFilter(name: "CIQRCodeGenerator")!
  f.setValue(url.data(using: .utf8)!, forKey: "inputMessage"); f.setValue("Q", forKey: "inputCorrectionLevel")
  let small = f.outputImage!
  let img = small.samplingNearest().transformed(by: CGAffineTransform(scaleX: 24, y: 24))
  let out = URL(fileURLWithPath: a[0]).appendingPathComponent(name + ".png")
  try! ctx.writePNGRepresentation(of: img, to: out, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
  let back = CIImage(contentsOf: out)!
  let pad = back.transformed(by: CGAffineTransform(translationX: 100, y: 100)).composited(over: CIImage(color: .white).cropped(to: CGRect(x: 0, y: 0, width: back.extent.width + 200, height: back.extent.height + 200)))
  let d = CIDetector(ofType: CIDetectorTypeQRCode, context: ctx, options: nil)!
  let got = (d.features(in: pad).first as? CIQRCodeFeature)?.messageString ?? "nothing"
  print(got == url ? "OK  " : "BAD ", name, got)
  if got != url { exit(1) }
}
