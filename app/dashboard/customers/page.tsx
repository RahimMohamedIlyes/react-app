import { rejects } from "assert";
import { promises } from "dns";

export default async function Page() {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
  const todo = await response.json();

  function getNumber(){
    return new Promise(function(resolve, reject){
      setTimeout(() => {
          resolve(10);
      }, 1000);
    });
  }

  async function consume(){
    const result = await getNumber();
    console.log(result);
  }

  return (<div>
      <h1> Posts Page</h1>
      <h2>{todo.title}</h2>
    </div>
  );
}