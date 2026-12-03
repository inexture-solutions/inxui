import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MantineProvider } from '@inexture/core';
import AcceptedFileTypeCard from '../components/upload/accepted-file-type-card';
import { fileIConsStatic } from '../components/upload/extensions';

const iconFor = (extension: string) =>
  fileIConsStatic.find((item) => item.extension === extension)?.icon;

const renderWithUrl = (url: string) =>
  renderToStaticMarkup(
    createElement(
      MantineProvider,
      null,
      createElement(AcceptedFileTypeCard, {
        files: null,
        isMultiple: false,
        cardHeight: 250,
        url,
      }),
    ),
  );

const iconSrc = (html: string) =>
  html.match(/<img[^>]*alt="AcceptedFile"[^>]*>/)?.[0].match(/src="([^"]*)"/)?.[1];

describe('AcceptedFileTypeCard with an existing file URL', () => {
  it.each([
    ['invoice.pdf', 'pdf'],
    ['photo.jpg', 'jpg'],
    ['photo.JPEG', 'jpg'],
    ['logo.svg', 'svg'],
    ['report.docx', 'docx'],
    ['sheet.xls', 'xls'],
    ['sheet.xlsx', 'xlsx'],
    ['deck.pptx', 'pptx'],
    ['photo.png', 'png'],
    ['q3.report.final.pdf?sig=abc', 'pdf'],
  ])('shows the file-type icon for %s', (file, extension) => {
    const html = renderWithUrl(`https://cdn.example.com/files/${file}`);
    expect(iconSrc(html)).toBe(iconFor(extension));
  });

  it('shows the full file name', () => {
    const html = renderWithUrl('https://cdn.example.com/files/q3.report.final.pdf');
    expect(html).toContain('q3.report.final.pdf');
  });
});
