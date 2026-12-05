# Consulta de partes diarios

Use um projeto separado do Apps Script com Code.gs e Index.html. Configure a propriedade PARTES_SHEET_ID com o ID da planilha de registro. Publique o aplicativo web para executar como o usuário que o acessa e exigir conta Google. O leitor precisa da permissão de visualizador na planilha. O projeto só expõe uma consulta, com filtros por data, destino e boleta. A conexão de escrita usa o projeto separado em planilla/.
