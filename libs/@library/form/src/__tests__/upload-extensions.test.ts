import { describe, it, expect } from 'vitest';
import {
  extractFileNameAndExtensionFromUrl,
  fileIConsStatic,
  getFileIcon,
  getFileIconByExtension,
} from '../components/upload/extensions';

const iconFor = (extension: string) =>
  fileIConsStatic.find((item) => item.extension === extension)?.icon;

describe('getFileIconByExtension', () => {
  it.each(['png', 'jpg', 'svg', 'webp', 'pdf', 'xls', 'xlsx', 'doc', 'docx', 'ppt', 'pptx'])(
    'returns the icon for .%s',
    (extension) => {
      expect(getFileIconByExtension(extension)).toBeDefined();
      expect(getFileIconByExtension(extension)).toBe(iconFor(extension));
    },
  );

  it('matches case-insensitively', () => {
    expect(getFileIconByExtension('PDF')).toBe(iconFor('pdf'));
    expect(getFileIconByExtension('Docx')).toBe(iconFor('docx'));
  });

  it('treats .jpeg as .jpg', () => {
    expect(getFileIconByExtension('jpeg')).toBe(iconFor('jpg'));
  });

  it('returns undefined for unknown or empty extensions', () => {
    expect(getFileIconByExtension('exe')).toBeUndefined();
    expect(getFileIconByExtension('')).toBeUndefined();
  });

  it('keeps every table extension free of stray punctuation', () => {
    for (const { extension } of fileIConsStatic) {
      expect(extension).toMatch(/^[a-z0-9]+$/);
    }
  });
});

describe('getFileIcon', () => {
  it('still resolves icons from a File MIME type', () => {
    const file = new File(['x'], 'invoice.pdf', { type: 'application/pdf' });
    expect(getFileIcon(file)).toBe(iconFor('pdf'));
  });
});

describe('extractFileNameAndExtensionFromUrl', () => {
  it('splits a simple file name', () => {
    expect(extractFileNameAndExtensionFromUrl('https://cdn.example.com/files/invoice.pdf')).toEqual({
      url: 'https://cdn.example.com/files/invoice.pdf',
      fileName: 'invoice',
      extension: 'pdf',
    });
  });

  it('uses the last dot for names that contain dots', () => {
    const info = extractFileNameAndExtensionFromUrl('https://cdn.example.com/q3.report.final.pdf');
    expect(info.fileName).toBe('q3.report.final');
    expect(info.extension).toBe('pdf');
  });

  it('ignores the query string and decodes the name', () => {
    const info = extractFileNameAndExtensionFromUrl(
      'https://cdn.example.com/My%20Resume.docx?X-Amz-Signature=abc.def',
    );
    expect(info.fileName).toBe('My Resume');
    expect(info.extension).toBe('docx');
  });

  it('returns an empty extension when the name has none', () => {
    const info = extractFileNameAndExtensionFromUrl('https://cdn.example.com/files/README');
    expect(info.fileName).toBe('README');
    expect(info.extension).toBe('');
  });
});
