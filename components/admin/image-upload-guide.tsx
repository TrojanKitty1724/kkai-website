import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Upload, Github } from "lucide-react"

export function ImageUploadGuide() {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Image Upload Options
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Github className="h-4 w-4" />
              <h3 className="font-semibold">GitHub (Free)</h3>
            </div>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Upload image to public GitHub repo</li>
              <li>2. Click "Raw" button on image</li>
              <li>3. Copy the raw URL</li>
              <li>4. Paste in URL field</li>
            </ol>
            <p className="text-xs text-green-600 mt-2">✅ Free & reliable</p>
          </div>

          <div className="border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <ExternalLink className="h-4 w-4" />
              <h3 className="font-semibold">ImgBB (Free)</h3>
            </div>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Go to imgbb.com</li>
              <li>2. Upload your image</li>
              <li>3. Copy direct link</li>
              <li>4. Paste in URL field</li>
            </ol>
            <p className="text-xs text-green-600 mt-2">✅ Simple & fast</p>
          </div>

          <div className="border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Upload className="h-4 w-4" />
              <h3 className="font-semibold">File Upload</h3>
            </div>
            <ol className="text-sm text-gray-600 space-y-1">
              <li>1. Select "Upload File" option</li>
              <li>2. Choose image from device</li>
              <li>3. Image converts to base64</li>
              <li>4. Ready to use!</li>
            </ol>
            <p className="text-xs text-yellow-600 mt-2">⚠️ Larger file sizes</p>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tips:</h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• For GitHub: Use format `https://raw.githubusercontent.com/username/repo/main/path/image.jpg`</li>
            <li>• Recommended image size: 300x300px for instructor photos</li>
            <li>• Supported formats: JPG, PNG, WebP</li>
            <li>• For production: Consider Vercel Blob or Cloudinary</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
