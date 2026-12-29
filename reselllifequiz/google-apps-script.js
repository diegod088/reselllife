function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    if (!e || !e.postData || !e.postData.contents) {
      return ContentService.createTextOutput(
        JSON.stringify({ result: 'error', message: 'No data' })
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Data',
        'Nome',
        'Email',
        'Telefono',
        'Punteggio',
        'D1: Esperienza vendita online',
        'D2: Tempo settimanale',
        'D3: Cosa vuole fare',
        'D4: Budget iniziale',
        'D5: Ostacolo principale',
        'D6: Età'
      ]);
      sheet.getRange(1, 1, 1, 11).setFontWeight('bold').setBackground('#d9d2e9');
    }

    var ans = data.answers || {};

    sheet.appendRow([
      new Date(),
      data.nome || '',
      data.email || '',
      data.telefono || '',
      data.score ? data.score + '/100' : '',
      ans['1'] || '',
      ans['2'] || '',
      ans['3'] || '',
      ans['4'] || '',
      ans['5'] || '',
      ans['6'] || ''
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ result: 'success' })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: 'error', message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
