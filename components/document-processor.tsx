"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Upload, FileText, Eye, CheckCircle, AlertCircle, Loader2, Download } from "lucide-react"

interface DocumentProcessorProps {
  onProcessingComplete?: (extractedText: string, confidence: number) => void
}

export default function DocumentProcessor({ onProcessingComplete }: DocumentProcessorProps) {
  const [files, setFiles] = useState<File[]>([])
  const [processing, setProcessing] = useState(false)
  const [processedDocs, setProcessedDocs] = useState<
    Array<{
      file: File
      extractedText: string
      confidence: number
      status: "processing" | "completed" | "error"
      progress: number
    }>
  >([])

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files)
      setFiles((prev) => [...prev, ...newFiles])
    }
  }

  const simulateOCRProcessing = async (file: File) => {
    const docIndex = processedDocs.length

    // Initialize processing state
    setProcessedDocs((prev) => [
      ...prev,
      {
        file,
        extractedText: "",
        confidence: 0,
        status: "processing",
        progress: 0,
      },
    ])

    // Simulate OCR processing with progress updates
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise((resolve) => setTimeout(resolve, 200))
      setProcessedDocs((prev) => prev.map((doc, index) => (index === docIndex ? { ...doc, progress } : doc)))
    }

    // Simulate extracted text based on file type
    const mockExtractedText = file.type.includes("pdf")
      ? `[PDF Document Analysis]\n\nSubject: Water Supply Complaint\n\nDear Sir/Madam,\n\nI am writing to bring to your attention the severe water shortage issue in our locality. The water supply has been irregular for the past two weeks, causing significant inconvenience to residents.\n\nLocation: Sector 15, Block A\nIssue Duration: 2 weeks\nAffected Households: Approximately 50\n\nI request immediate action to resolve this matter.\n\nThank you,\nRajesh Kumar\nContact: 9876543210`
      : `[Image Text Recognition]\n\nApplication for Road Repair\n\nTo: Municipal Corporation\nFrom: Citizens of MG Road\n\nWe hereby request urgent repair of the damaged road section near the market area. The potholes have made commuting difficult and dangerous.\n\nLocation: MG Road, Near Central Market\nIssue: Multiple potholes and damaged surface\nUrgency: High (Safety concern)\n\nSignatures: [Multiple signatures detected]`

    const confidence = Math.random() * 0.15 + 0.85 // 85-100% confidence

    // Complete processing
    setProcessedDocs((prev) =>
      prev.map((doc, index) =>
        index === docIndex
          ? {
              ...doc,
              extractedText: mockExtractedText,
              confidence,
              status: "completed",
              progress: 100,
            }
          : doc,
      ),
    )

    if (onProcessingComplete) {
      onProcessingComplete(mockExtractedText, confidence)
    }
  }

  const processAllDocuments = async () => {
    setProcessing(true)

    for (const file of files) {
      await simulateOCRProcessing(file)
    }

    setProcessing(false)
  }

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.9) return "text-green-600"
    if (confidence >= 0.7) return "text-yellow-600"
    return "text-red-600"
  }

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 0.9) return "default"
    if (confidence >= 0.7) return "secondary"
    return "destructive"
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle>Document Upload & OCR Processing</CardTitle>
          <CardDescription>Upload documents for automatic text extraction and analysis</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <div className="space-y-2">
              <label htmlFor="document-upload" className="cursor-pointer">
                <span className="text-primary hover:underline">Click to upload documents</span>
                <span className="text-muted-foreground"> or drag and drop</span>
              </label>
              <input
                id="document-upload"
                type="file"
                multiple
                onChange={handleFileUpload}
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              />
              <p className="text-sm text-muted-foreground">Supports PDF, DOC, JPG, PNG up to 10MB each</p>
            </div>
          </div>

          {files.length > 0 && (
            <div className="mt-6">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-medium">Uploaded Files ({files.length})</h4>
                <Button
                  onClick={processAllDocuments}
                  disabled={processing || processedDocs.length > 0}
                  className="flex items-center space-x-2"
                >
                  {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
                  <span>{processing ? "Processing..." : "Start OCR Processing"}</span>
                </Button>
              </div>

              <div className="space-y-3">
                {files.map((file, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-sm">{file.name}</p>
                        <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <Badge variant="outline">{file.type.split("/")[1].toUpperCase()}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Processing Results */}
      {processedDocs.length > 0 && (
        <div className="space-y-4">
          {processedDocs.map((doc, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <CardTitle className="text-lg">{doc.file.name}</CardTitle>
                  </div>
                  <div className="flex items-center space-x-2">
                    {doc.status === "processing" && <Loader2 className="h-4 w-4 animate-spin text-blue-600" />}
                    {doc.status === "completed" && <CheckCircle className="h-4 w-4 text-green-600" />}
                    {doc.status === "error" && <AlertCircle className="h-4 w-4 text-red-600" />}
                    <Badge
                      variant={
                        doc.status === "completed"
                          ? "default"
                          : doc.status === "processing"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {doc.status === "processing" ? "Processing" : doc.status === "completed" ? "Completed" : "Error"}
                    </Badge>
                  </div>
                </div>
                {doc.status === "processing" && (
                  <div className="space-y-2">
                    <Progress value={doc.progress} className="w-full" />
                    <p className="text-sm text-muted-foreground">Processing document... {doc.progress}%</p>
                  </div>
                )}
                {doc.status === "completed" && (
                  <div className="flex items-center space-x-4">
                    <Badge variant={getConfidenceBadge(doc.confidence)}>
                      Confidence: {(doc.confidence * 100).toFixed(1)}%
                    </Badge>
                    <span className={`text-sm ${getConfidenceColor(doc.confidence)}`}>
                      {doc.confidence >= 0.9 ? "Excellent" : doc.confidence >= 0.7 ? "Good" : "Needs Review"}
                    </span>
                  </div>
                )}
              </CardHeader>

              {doc.status === "completed" && (
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h4 className="font-medium">Extracted Text</h4>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                    <Textarea value={doc.extractedText} readOnly rows={8} className="font-mono text-sm" />

                    {/* AI Analysis Preview */}
                    <div className="border-t pt-4">
                      <h5 className="font-medium mb-2">AI Analysis Preview</h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Detected Category:</span>
                          <p className="font-medium">
                            {doc.extractedText.includes("water")
                              ? "Water Supply"
                              : doc.extractedText.includes("road")
                                ? "Public Works"
                                : "General"}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Priority Level:</span>
                          <p className="font-medium">
                            {doc.extractedText.includes("urgent") || doc.extractedText.includes("severe")
                              ? "High"
                              : "Medium"}
                          </p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Sentiment:</span>
                          <p className="font-medium">{doc.extractedText.includes("thank") ? "Neutral" : "Concerned"}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
