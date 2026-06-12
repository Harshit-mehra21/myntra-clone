export const exportTransactionsCsv =
(
  transactions: any[]
) => {

  const headers =

    "Invoice ID,Payment ID,Amount,Status\n";

  const rows =

    transactions
      .map(
        (t) =>

          `${t.invoiceId},${t.paymentId},${t.total},${t.status}`
      )
      .join("\n");

  const csv =

    headers + rows;

  const blob =
    new Blob(
      [csv],
      {
        type:
          "text/csv",
      }
    );

  const url =
    URL.createObjectURL(
      blob
    );

  const a =
    document.createElement(
      "a"
    );

  a.href = url;

  a.download =
    "transactions.csv";

  a.click();
};