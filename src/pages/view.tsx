import { useState } from "react";
import JsonViewer from "@/components/jsonr";
import { Button } from "@/components/ui/button";
import axios from 'axios';

const Xxy = () => {
  const [data, setData] = useState({}); // start empty

  const generateData = async () => {
    
try{
    const response= await axios.get("https://jsonplaceholder.typicode.com/posts/1");
setData(response);
    }catch(error){
      console.error("Error fetching data:", error);

    }
  };
  

  return (
    <div className="h-screen flex flex-col bg-black">
      {/* Top */}
      <div className="bg-blue-500 h-24 flex items-center justify-center text-white text-xl">
        <Button onClick={generateData}>Generate New Data</Button>
      </div>
<div>this is alos a div but a big</div>

<div>ok another example</div>
      {/* Bottom */}
      <div className="bg-green-500 flex-1 flex items-start justify-center text-white text-xl overflow-auto p-4 w-full">
        {data? (
          <JsonViewer data={data} />
        ) : (
          <p>No data yet</p>
        )}
      </div>
    </div>
  );
};

export default Xxy;
