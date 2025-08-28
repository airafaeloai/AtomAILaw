import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Upload, File, X, Mic, CheckCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";

interface DocumentUploadProps {
  onUploadComplete?: () => void;
}

export default function DocumentUpload({ onUploadComplete }: DocumentUploadProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [context, setContext] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const validFiles = acceptedFiles.filter(file => {
      const isValidType = file.type === "application/pdf" || 
                         file.type.startsWith("image/");
      const isValidSize = file.size <= 10 * 1024 * 1024; // 10MB

      if (!isValidType) {
        toast({
          variant: "destructive",
          title: "Nieprawidłowy typ pliku",
          description: `Plik ${file.name} ma nieprawidłowy format. Obsługujemy tylko PDF, JPG i PNG.`,
        });
        return false;
      }

      if (!isValidSize) {
        toast({
          variant: "destructive",
          title: "Plik zbyt duży",
          description: `Plik ${file.name} jest większy niż 10MB.`,
        });
        return false;
      }

      return true;
    });

    setSelectedFiles(prev => [...prev, ...validFiles]);
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/*': ['.jpeg', '.jpg', '.png']
    },
    maxSize: 10 * 1024 * 1024,
    multiple: true
  });

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const createCaseMutation = useMutation({
    mutationFn: async (caseData: any) => {
      if (!user) throw new Error("User not authenticated");
      
      const response = await fetch("/api/cases", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify(caseData),
      });

      if (!response.ok) {
        throw new Error("Failed to create case");
      }

      return response.json();
    },
    onSuccess: async (newCase) => {
      // Upload documents for the new case
      if (selectedFiles.length > 0) {
        await uploadDocuments(newCase.id);
      }
      
      queryClient.invalidateQueries({ queryKey: ['/api/cases'] });
      toast({
        title: "Sprawa utworzona pomyślnie",
        description: "Twoje dokumenty zostały przesłane i wkrótce rozpocznie się analiza.",
      });
      
      setSelectedFiles([]);
      setContext("");
      onUploadComplete?.();
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Błąd tworzenia sprawy",
        description: error.message || "Nie udało się utworzyć sprawy",
      });
    },
  });

  const uploadDocuments = async (caseId: string) => {
    const totalFiles = selectedFiles.length;
    let uploadedFiles = 0;

    for (const file of selectedFiles) {
      const formData = new FormData();
      formData.append("document", file);
      formData.append("caseId", caseId);

      try {
        const response = await fetch("/api/documents", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`,
          },
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Failed to upload ${file.name}`);
        }

        uploadedFiles++;
        setUploadProgress((uploadedFiles / totalFiles) * 100);
      } catch (error) {
        console.error(`Error uploading ${file.name}:`, error);
        toast({
          variant: "destructive",
          title: "Błąd przesyłania",
          description: `Nie udało się przesłać pliku ${file.name}`,
        });
      }
    }
  };

  const handleSubmit = () => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Błąd autoryzacji",
        description: "Musisz być zalogowany aby przesłać dokumenty",
      });
      return;
    }

    if (selectedFiles.length === 0) {
      toast({
        variant: "destructive",
        title: "Brak plików",
        description: "Wybierz przynajmniej jeden plik do przesłania",
      });
      return;
    }

    const caseData = {
      title: selectedFiles.length === 1 
        ? selectedFiles[0].name 
        : `Sprawa z ${selectedFiles.length} dokumentami`,
      description: context || undefined,
      brandId: "default-brand-id", // This would be determined by current brand
      priority: "standard",
      status: "pending",
    };

    createCaseMutation.mutate(caseData);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const isUploading = createCaseMutation.isPending;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Document Upload Zone */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
              isDragActive
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary hover:bg-primary/5"
            }`}
            data-testid="document-upload-zone"
          >
            <input {...getInputProps()} />
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Upload className="text-primary h-8 w-8" />
              </div>
              <div>
                <p className="text-xl font-semibold">
                  {isDragActive
                    ? "Upuść dokumenty tutaj"
                    : "Przeciągnij i upuść dokumenty tutaj"}
                </p>
                <p className="text-muted-foreground mt-2">lub kliknij aby wybrać pliki</p>
              </div>
              <div className="flex justify-center">
                <Button 
                  type="button" 
                  disabled={isUploading}
                  data-testid="button-select-files"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Wybierz pliki
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Obsługujemy pliki PDF, JPG, PNG (max. 10MB każdy)
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Files List */}
      {selectedFiles.length > 0 && (
        <Card className="mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Wybrane pliki ({selectedFiles.length})</h3>
            <div className="space-y-2">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                  data-testid={`selected-file-${index}`}
                >
                  <div className="flex items-center space-x-3">
                    <File className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium text-sm">{file.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {formatFileSize(file.size)}
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(index)}
                    disabled={isUploading}
                    data-testid={`button-remove-file-${index}`}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Context Input */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <Label htmlFor="context" className="text-sm font-medium mb-2 block">
            Opisz swoją sytuację <span className="text-muted-foreground">(opcjonalne)</span>
          </Label>
          <Textarea
            id="context"
            placeholder="Np. Nie zgadzam się z wysokością żądanej kwoty, ponieważ..."
            className="resize-none"
            rows={4}
            value={context}
            onChange={(e) => setContext(e.target.value)}
            disabled={isUploading}
            data-testid="textarea-context"
          />
          <div className="flex items-center mt-3 text-sm text-muted-foreground">
            <Mic className="mr-2 h-4 w-4" />
            <Button 
              variant="link" 
              className="p-0 h-auto text-primary hover:underline"
              disabled={isUploading}
              data-testid="button-voice-recording"
            >
              Nagraj wiadomość głosową (do 2 min)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Upload Progress */}
      {isUploading && uploadProgress > 0 && (
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Przesyłanie dokumentów...</span>
                <span>{Math.round(uploadProgress)}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Submit Button */}
      <div className="flex justify-center">
        <Button
          onClick={handleSubmit}
          disabled={isUploading || selectedFiles.length === 0}
          size="lg"
          data-testid="button-submit-case"
        >
          {isUploading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
              Tworzenie sprawy...
            </>
          ) : (
            <>
              <CheckCircle className="mr-2 h-5 w-5" />
              Utwórz sprawę i rozpocznij analizę
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
