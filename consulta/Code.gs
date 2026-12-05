function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Consulta de partes diarios')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function listarPartes() {
  const id = PropertiesService.getScriptProperties().getProperty('PARTES_SHEET_ID');
  if (!id) throw new Error('La consulta todavía no está configurada.');
  const hoja = SpreadsheetApp.openById(id).getSheetByName('PARTES_DIARIOS');
  if (!hoja) throw new Error('No se encontró la hoja PARTES_DIARIOS.');
  const filas = hoja.getLastRow() - 1;
  if (filas < 1) return [];
  return hoja.getRange(2, 1, filas, 17).getDisplayValues()
    .filter(fila => fila[13])
    .map(fila => ({
      fecha: fila[0], maquina: fila[3], operador: fila[4], sector: fila[6],
      trabajo: fila[7], horas: fila[12], boleta: fila[13], destino: fila[16]
    }))
    .reverse();
}
