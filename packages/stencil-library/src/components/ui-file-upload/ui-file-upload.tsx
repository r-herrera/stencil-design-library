
import { Component, Host, h, Prop, State, Event, EventEmitter } from "@stencil/core";

@Component({
  tag: "ui-file-upload",
  styleUrl: "ui-file-upload.css",
  shadow: true,
})
export class UiFileUpload {
  @Prop() accept: string = "image/*,application/pdf";
  @Prop() multiple: boolean = false;
  @Prop() maxSize: number = 10 * 1024 * 1024; // 10MB
  @Prop() maxFiles: number = 5;
  @State() files: Array<{file: File, id: string, progress: number, status: "uploading" | "success" | "error"}> = [];
  @State() dragOver: boolean = false;
  @Event() filesSelected: EventEmitter<File[]>;
  @Event() fileRemoved: EventEmitter<string>;

  private fileInput: HTMLInputElement;

  private handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    this.dragOver = true;
  };

  private handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    this.dragOver = false;
  };

  private handleDrop = (e: DragEvent) => {
    e.preventDefault();
    this.dragOver = false;
    const droppedFiles = Array.from(e.dataTransfer?.files || []);
    this.processFiles(droppedFiles);
  };

  private handleFileSelect = (e: Event) => {
    const target = e.target as HTMLInputElement;
    const selectedFiles = Array.from(target.files || []);
    this.processFiles(selectedFiles);
  };

  private processFiles = (fileList: File[]) => {
    const validFiles = fileList.filter(file => {
      if (file.size > this.maxSize) return false;
      if (this.files.length >= this.maxFiles) return false;
      return true;
    });

    const newFiles = validFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
      status: "uploading" as const
    }));

    this.files = [...this.files, ...newFiles];
    this.filesSelected.emit(validFiles);

    // Simulate upload progress
    newFiles.forEach(fileObj => {
      this.simulateUpload(fileObj.id);
    });
  };

  private simulateUpload = (fileId: string) => {
    const interval = setInterval(() => {
      this.files = this.files.map(f => {
        if (f.id === fileId) {
          const newProgress = Math.min(f.progress + Math.random() * 20, 100);
          const newStatus = newProgress === 100 ? "success" : f.status;
          return { ...f, progress: newProgress, status: newStatus };
        }
        return f;
      });

      const file = this.files.find(f => f.id === fileId);
      if (file?.progress >= 100) {
        clearInterval(interval);
      }
    }, 200);
  };

  private removeFile = (fileId: string) => {
    this.files = this.files.filter(f => f.id !== fileId);
    this.fileRemoved.emit(fileId);
  };

  private formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  render() {
    return (
      <Host>
        <div class="file-upload">
          <div
            class={`file-upload__dropzone ${this.dragOver ? "file-upload__dropzone--dragover" : ""}`}
            onDragOver={this.handleDragOver}
            onDragLeave={this.handleDragLeave}
            onDrop={this.handleDrop}
            onClick={() => this.fileInput?.click()}
          >
            <div class="file-upload__dropzone-content">
              <ui-icon name="upload-cloud" size="large" color="#9ca3af"></ui-icon>
              <h3 class="file-upload__title">Drop files here or click to browse</h3>
              <p class="file-upload__subtitle">
                Max {this.maxFiles} files, up to {this.formatFileSize(this.maxSize)} each
              </p>
              <ui-button-enhanced variant="primary" icon="folder">
                Choose Files
              </ui-button-enhanced>
            </div>
            <input
              ref={el => this.fileInput = el}
              type="file"
              class="file-upload__input"
              accept={this.accept}
              multiple={this.multiple}
              onChange={this.handleFileSelect}
            />
          </div>

          {this.files.length > 0 && (
            <div class="file-upload__files">
              <h4 class="file-upload__files-title">Uploaded Files ({this.files.length})</h4>
              {this.files.map(fileObj => (
                <ui-card class="file-upload__file-card">
                  <div class="file-upload__file-info">
                    <div class="file-upload__file-icon">
                      <ui-icon name="file" size="medium" color="#6b7280"></ui-icon>
                    </div>
                    <div class="file-upload__file-details">
                      <span class="file-upload__file-name">{fileObj.file.name}</span>
                      <span class="file-upload__file-size">{this.formatFileSize(fileObj.file.size)}</span>
                    </div>
                    <div class="file-upload__file-status">
                      {fileObj.status === "uploading" && (
                        <ui-spinner size="small"></ui-spinner>
                      )}
                      {fileObj.status === "success" && (
                        <ui-icon name="check-circle" size="medium" color="#059669"></ui-icon>
                      )}
                      {fileObj.status === "error" && (
                        <ui-icon name="x-circle" size="medium" color="#dc2626"></ui-icon>
                      )}
                    </div>
                    <ui-button-enhanced
                      variant="secondary"
                      size="small"
                      icon="trash"
                      onClick={() => this.removeFile(fileObj.id)}
                    ></ui-button-enhanced>
                  </div>
                  {fileObj.status === "uploading" && (
                    <div class="file-upload__progress">
                      <div 
                        class="file-upload__progress-bar"
                        style={{width: `${fileObj.progress}%`}}
                      ></div>
                    </div>
                  )}
                </ui-card>
              ))}
            </div>
          )}
        </div>
      </Host>
    );
  }
}
