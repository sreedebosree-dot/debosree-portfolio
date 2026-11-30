exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: "Method Not Allowed"
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");
    const { name, email, phone, message } = data;

    if (!email) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Email is required" })
      };
    }

    const nameParts = (name || "").trim().split(" ");
    const firstname = nameParts.shift() || "";
    const lastname = nameParts.join(" ");

    const response = await fetch(
      `https://api.hubapi.com/crm/v3/objects/contacts/${encodeURIComponent(email)}?idProperty=email`,
      {
        method: "PUT",
        headers: {
          "Authorization": `Bearer ${process.env.HUBSPOT_SERVICE_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          properties: {
            email,
            firstname,
            lastname,
            phone
          }
        })
      }
    );

    const result = await response.json();

    if (!response.ok) {
      return {
        statusCode: response.status,
        body: JSON.stringify(result)
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Contact saved to HubSpot"
      })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server error" })
    };
  }
};