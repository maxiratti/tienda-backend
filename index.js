const BASE_URL = 'https://fakestoreapi.com';

async function main() {
  const [, , method, resource, ...args] = process.argv;

  try {
    if (method === 'GET') {
      await handleGet(resource);
    } else if (method === 'POST') {
      await handlePost(resource, args);
    } else if (method === 'DELETE') {
      await handleDelete(resource);
    } else {
      console.log('Método no válido');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}



async function handleGet(resource) {
  const url = `${BASE_URL}/${resource}`;

  const res = await fetch(url);
  const data = await res.json();

  console.log(data);
}

async function handlePost(resource, args) {
  const [title, price, category] = args;

  const res = await fetch(`${BASE_URL}/${resource}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title,
      price: Number(price),
      category
    })
  });

  const data = await res.json();
  console.log(data);
}

async function handleDelete(resource) {
  const res = await fetch(`${BASE_URL}/${resource}`, {
    method: 'DELETE'
  });

  const data = await res.json();
  console.log(data);
}


main();