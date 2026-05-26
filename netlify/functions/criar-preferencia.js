exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { items, payer, pedidoId } = JSON.parse(event.body);

    const response = await fetch('https://api.mercadopago.com/checkout/preferences', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer APP_USR-6399756144011844-052612-463dd6d9ff23b2f3706098ea7d609b7f-817865754'
      },
      body: JSON.stringify({
        items: items,
        payer: payer,
        back_urls: {
          success: 'https://hanario.netlify.app?pagamento=aprovado&pedido=' + pedidoId,
          failure: 'https://hanario.netlify.app?pagamento=falhou',
          pending: 'https://hanario.netlify.app?pagamento=pendente'
        },
        auto_return: 'approved',
        external_reference: pedidoId,
        statement_descriptor: 'HANA RIO'
      })
    });

    const data = await response.json();

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    };

  } catch (err) {
    console.error('Erro:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message })
    };
  }
};
