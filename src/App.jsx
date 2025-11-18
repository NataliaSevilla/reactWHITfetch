import { useEffect, useState } from "react";
function App() {
  // ¡Importante!
  // Crear un fichero .env con las variables necesarias
  const baseApiUrl = import.meta.env.VITE_API_URL;
  const userId = import.meta.env.VITE_API_USER_ID;
  const secret = import.meta.env.VITE_API_SECRET;

  const apiUrl = `${baseApiUrl}/todos/${userId}/${secret}`;
  console.log("Api url: ", apiUrl);
  const [data, setData] = useState();
  // console.log("data......", data);
  const [error, setError] = useState();

  function fetchData() {
    fetch(apiUrl)
      .then((res) => {
        if (!res.ok) {
          // throw new Error(`Error: status ${res.status}`)
          throw new Error("Error: status " + res.status);
        }
        // devolvemos la promesa
        return res.json();
      })
      .then((result) => {
        // Aquí tenemos un json con la respuesta
        console.log("result: ", result);
        if (!Array.isArray(result)) {
          throw new Error("result is not an array");
        }
        setData(result);
      })
      .catch((err) => {
        console.error("ERR:", err.message);
        setError(err.message);
      });
  }
  // Importante! Usamos useEffect para evitar problemas como ejecución infinita, etc.
  useEffect(fetchData, []);
  if (error) {
    return <div>Got error: {error}</div>;
  }
  if (!data) {
    return <div>Loading.....</div>;
  }

  function printRow(row) {
    // cuando se usa mpa, hay que usar el key xD no olvidar.
    // visto el json (en el .env esta url)
    // array de objetos, y cada objeto tiene id y title, es lo que se pinta.
    return (
      <tr key={row.id}>
        <td>{row.id}</td>
        <td>{row.title}</td>
        <td></td>
      </tr>
    );
  }

  // crear post en todo
  function createToDo() {


  }



  return (
    <>
      <h3>Hola App</h3>
      <table>
        <thead>
          <tr>
            <th>id</th>
            <th>title</th>
            <th>Completed</th>
          </tr>
        </thead>
        <tbody>{data.map((el) => printRow(el))}</tbody>
      </table>

      <form action="" method="post">
        <input type="text" name="title" id="title" />
        <input type="submit" value="Crear" />
      </form>

      {/*   <p>data: {JSON.stringify(data)}</p> */}
    </>
  );
}
export default App;
