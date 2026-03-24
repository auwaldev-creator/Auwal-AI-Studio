declare module "html2pdf.js" {
  interface Html2PdfInstance {
    from(element: HTMLElement): Html2PdfInstance;
    set(options: Record<string, unknown>): Html2PdfInstance;
    save(): Promise<void>;
    output(type: string): Promise<unknown>;
  }

  function html2pdf(): Html2PdfInstance;
  export default html2pdf;
}
