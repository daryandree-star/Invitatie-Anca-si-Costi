# Conectarea formularului la Google Sheets

`Code.gs` este pregătit pentru foaia furnizată. Scriptul creează o filă separată numită **Confirmări** și adaugă data, numele, răspunsul și numărul de persoane.

## Activare

1. Deschide foaia Google și alege **Extensii → Apps Script**.
2. Înlocuiește conținutul fișierului `Code.gs` cu cel din acest folder și salvează proiectul.
3. Alege **Deploy → New deployment → Web app**.
4. Configurează **Execute as: Me** și **Who has access: Anyone**, apoi publică. Accesul „Anyone” permite invitaților să trimită răspunsuri fără să se autentifice; scriptul doar adaugă rânduri în fila Confirmări.
5. Copiază URL-ul Web app și lipește-l în `index.html`, în constanta `googleScriptUrl`.

După publicare și adăugarea URL-ului, actualizează repository-ul GitHub cu `index.html` și imaginile.