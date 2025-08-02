import { useState } from "react";
import './css/Qrcode.css'
export const Qrcode = () => {
    const [img,setImg]=useState();
    const [loading,setLoading]=useState(false);
    const [qrData,setQrData]=useState("https://www.google.com");
    const [qrSize,setQrSize]=useState("200x200");
    async function generateQR()
    {
        setLoading(true);
        try{
            const url=await fetch(`https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrData)}&size=${qrSize}`);
            setImg(url);
        }

        catch(error)
        {
            console.log("Error occured:"+error);
        }
        finally{setLoading(false);}}
        function download()
        {
            fetch(img).then(response =>response.blob()).then(blob=>{
                const url=window.URL.createObjectURL(blob);
                const a=document.createElement('a');
                a.href=url;
                a.download='image.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
            });
        }
  return (
    <div className="container">
        {/* <img src="Images/User gif.gif" className="qr-image" width="200" height="150"/> */}
        {loading && <p>Please wait a moment</p>}
        {img && <img src={img} className="qr-image"/>}
        {<div>
            <label htmlFor="data1" className="input-label">Data QRcode</label>
            <input type="text" value={qrData} id="data1" onChange={(e)=>
                setQrData (e.target.value)}/>
            <label htmlFor="size" className="input-label">Image size</label>
            <input type="text" id="size" placeholder="Enter image size" value={qrSize} onChange={(e)=>setQrSize(e.target.value)}/>
            <button className="generate" onClick={generateQR}>Generate QR code</button>
            <button className="download" onClick={download}>Download QR code</button>
            
        </div>}
        </div>
 );
}