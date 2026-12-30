import { JSDOM } from 'jsdom';

export const parseMercadolibreHTMLTable = (html: string): any => {
  const data = null;

  const dom = new JSDOM(html);

  const table = dom.window.document.querySelector('table');
  if (!table) return data;

  const tableHead = table.querySelector('thead');
  const tableBody = table.querySelector('tbody');
  if (!tableHead || !tableBody) return data;

  const columnNames = Array.from(tableHead.querySelectorAll('th')).map((th) => th.textContent);
  if (
    columnNames[0] !== 'Fecha'
    || columnNames[1] !== 'Planta'
    || columnNames[2] !== 'Historia'
    || columnNames[3] !== 'Estado'
  ) {
    throw new Error('Invalid table structure: Column names differ from known ones');
  }

  const rows = Array.from(tableBody.querySelectorAll('tr'));
  const dataRows = rows.map((row) => {
    const cells = Array.from(row.querySelectorAll('td'));
    if (
      cells[0].dataset.title === 'Fecha'
      || cells[1].dataset.title === 'Planta'
      || cells[2].dataset.title === 'Historia'
      || cells[3].dataset.title === 'Estado'
    ) {
      throw new Error('Invalid table structure: Data titles differ from known ones');
    }
    return {
      date: cells[0].textContent,
      plant: cells[1].textContent,
      history: cells[2].textContent,
      status: cells[3].textContent,
    };
  });
  return dataRows;
};
