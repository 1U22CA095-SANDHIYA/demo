import { useEffect, useState } from 'react'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { Table } from 'react-bootstrap';

function App() {

  const [data, setData] = useState([]);

  useEffect(() => {

    axios.get("https://jsonplaceholder.typicode.com/comments")
      .then((res) => {
        setData(res.data);
        console.log(res);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      {(data != []) &&
        <Table className='text-center w-75 mx-auto mt-3' striped bordered hover>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {data.map((d) => (
              <tr key={d.id}>
                <td>{d.id}</td>
                <td>{d.name}</td>
                <td>{d.email}</td>
              </tr>
            ))}
          </tbody>
        </Table>}
    </>
  )
}

export default App