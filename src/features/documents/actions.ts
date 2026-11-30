const NOTICE_EVENT = "documents:stub-notice";

function showStubNotice(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(NOTICE_EVENT));
  }
}

export function onSignDocument(_id: string): void {
  // TODO: Replace with the Documenso signing flow.
  showStubNotice();
}

export function onUploadDocument(): void {
  // TODO: Replace with the Documenso upload flow.
  showStubNotice();
}

export function onDownloadDocument(_id: string): void {
  // TODO: Replace with the Documenso download flow.
  showStubNotice();
}

export { NOTICE_EVENT };
