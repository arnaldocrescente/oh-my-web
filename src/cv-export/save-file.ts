export async function saveFile(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  // Safari still reads the URL after click() returns.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
