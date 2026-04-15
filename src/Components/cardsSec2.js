import React from "react";
import './sirs.css'



export default function CardSecTwo() {
    return(
//         <div className="mainBodyCards2 mt-3">
           



// <div className="cards ">
//   <img
//     src="./images/banner-1.jpg"
//     alt="Product"
//     style={{height:'100%',width:'100%'    }}
//   />

//   <div style={{ position: "absolute",top: "20%", left: "4%",}}>
//     <p className="imagehead">Porto Watches</p>
//     <div className="lastpriceTxt">
//         <label style={{fontWeight:'900',textDecoration:'line-through',fontSize:'23px'}}>20%</label>
//     <label style={{fontWeight:'900',color:'rgb(29,112,186)',fontSize:'32px',marginTop:'-10px'}}>30%</label>
//     <label style={{fontWeight:'900',fontSize:'23px',color:'rgb(29,112,186)',marginTop:'-5px'}}>OFF</label>
//     </div>
    
//     <button className="shopBtn2">SHOP NOW!</button>
//   </div>
// </div>



// {/* 2 card */}




//             <div className="cards sec">
//                 <img
//     src="./images/banner-2.jpg"
//     alt="Product"
//     style={{height:'100%',width:'100%'    }}
//   />
//   <div style={{ position: "absolute",top: "5%", left: "4%",}}>
//     <div style={{display:'flex',width:'460px',gap:'250px'}}>

// <div className="fiftyOff">
//         <div style={{display:'flex'}}>
//              <label style={{fontSize:'17px',fontWeight:'900'}}>50</label>
//         <label style={{paddingTop:'8px'}}>%</label>
//         </div>
//        <p style={{marginTop:'-7px',paddingLeft:'4px'}}>OFF</p>
//     </div>




//     <div className="seventyOff">
//         <div style={{display:'flex'}}>
//              <label style={{fontSize:'12px',}}>70</label>
//         <label style={{paddingTop:'5px'}}>%</label>
//         </div>
//        <p style={{marginTop:'-7px',paddingLeft:'4px'}}>OFF</p>
//     </div>

//     </div>
  

// <div className="dealTxt">


// <div className="deall">
//     <p>DEAL PROMOS</p>
//     <p className="start99">STARTING AT $99</p>

//       <button className="shopBtnBt">SHOP NOW!</button>

// </div>




// </div>

// <div className="thirtyOff">
//   <label>30</label>
//   <label>
//     %
//   </label>
//   <p>Off</p>
// </div>
    
//   </div>
                
                
                
                
                
                
//             </div>


// {/* 3 card */}


//             <div className="cards">
// <img
//     src="./images/banner-3.jpg"
//     alt="Product"
//     style={{height:'100%',width:'100%'    }}
//   />
  


  
//   <div style={{ position: "absolute",top: "20%", right: "7%",}}>






//     <p className="handbag">Handbags</p>
//     <p className="start99 again">STARTING AT $99</p>
    
//     <button className="shopBtn2 shpbtn3">SHOP NOW!</button>


// <div className="fourtyOff">
//   <label style={{fontWeight:'900',fontSize:'22px',paddingTop:'8px'}}>40</label>
//   <label >%</label>

// <p style={{marginTop:'-10px'}}>OFF</p>
// </div>


//   </div>
  
  
  
//               </div>





           

//         </div>


<>


{/* Mobile / Tablet (carousel with indicators) */}
<div
  id="cardsCarousel"
  className="carousel slide d-block d-md-none"
  data-bs-ride="carousel"
>
  {/* indicators */}
  <div className="carousel-indicators">
    <button
      type="button"
      data-bs-target="#cardsCarousel"
      data-bs-slide-to="0"
      className="active"
      aria-current="true"
    ></button>
    <button
      type="button"
      data-bs-target="#cardsCarousel"
      data-bs-slide-to="1"
    ></button>
    <button
      type="button"
      data-bs-target="#cardsCarousel"
      data-bs-slide-to="2"
    ></button>
  </div>

  <div className="carousel-inner">
    <div className="carousel-item active">
      {/* 👇 yahan pehla card paste karo */}
      <div className="cards">
        <img src="./images/banner-1.jpg" alt="Product" style={{ width: "100%",height:'100%' }} />
        <div style={{ position: "absolute",top: "20%", left: "4%",}}>
     <p className="imagehead">Porto Watches</p>
     <div className="lastpriceTxt">
         <label style={{fontWeight:'900',textDecoration:'line-through',fontSize:'23px'}}>20%</label>
     <label style={{fontWeight:'900',color:'rgb(29,112,186)',fontSize:'32px',marginTop:'-10px'}}>30%</label>
     <label style={{fontWeight:'900',fontSize:'23px',color:'rgb(29,112,186)',marginTop:'-5px'}}>OFF</label>
     </div>
    
     <button className="shopBtn2">SHOP NOW!</button>
   </div>
      </div>
    </div>

    <div className="carousel-item">
      {/* 👇 dusra card */}
      <div className="cards sec">
        <img src="./images/banner-2.jpg" alt="Product" style={{ width: "100%",height:'100%' }} />
        <div style={{ position: "absolute",top: "5%", left: "4%",}}>
    <div style={{display:'flex',width:'460px',gap:'250px'}}>

<div className="fiftyOff">
        <div style={{display:'flex'}}>
             <label style={{fontSize:'17px',fontWeight:'900'}}>50</label>
        <label style={{paddingTop:'8px'}}>%</label>
        </div>
       <p style={{marginTop:'-7px',paddingLeft:'4px'}}>OFF</p>
    </div>




    <div className="seventyOff">
        <div style={{display:'flex'}}>
             <label style={{fontSize:'12px',}}>70</label>
        <label style={{paddingTop:'5px'}}>%</label>
        </div>
       <p style={{marginTop:'-7px',paddingLeft:'4px'}}>OFF</p>
    </div>

    </div>
  

<div className="dealTxt">


<div className="deall">
    <p>DEAL PROMOS</p>
    <p className="start99">STARTING AT $99</p>

      <button className="shopBtnBt">SHOP NOW!</button>

</div>




 </div>

 <div className="thirtyOff">
   <label>30</label>
   <label>
     %
   </label>
   <p>Off</p>
 </div>
    
   {/* </div> */}
                
                
                
                
                
                
</div>
      </div>
    </div>

    <div className="carousel-item">
      {/* 👇 teesra card */}
      <div className="cards">
        <img src="./images/banner-3.jpg" alt="Product" style={{ width: "100%",height:'100%' }} />
        <div style={{ position: "absolute",top: "20%", right: "7%",}}>






    <p className="handbag">Handbags</p>
    <p className="start99 again">STARTING AT $99</p>
    
    <button className="shopBtn2 shpbtn3">SHOP NOW!</button>


<div className="fourtyOff">
  <label style={{fontWeight:'900',fontSize:'22px',paddingTop:'8px'}}>40</label>
  <label >%</label>

<p style={{marginTop:'-10px'}}>OFF</p>
</div>


  </div>
      </div>
    </div>
  </div>
</div>

{/* Desktop (original 3 cards side by side) */}
<div className="mainBodyCards2 mt-3 d-none d-md-flex">
  <div className="cards">
    <img src="./images/banner-1.jpg" alt="Product" style={{ width: "100%",height:'100%' }} />
      <div style={{ position: "absolute",top: "20%", left: "4%",}}>
     <p className="imagehead">Porto Watches</p>
     <div className="lastpriceTxt">
         <label style={{fontWeight:'900',textDecoration:'line-through',fontSize:'23px'}}>20%</label>
     <label style={{fontWeight:'900',color:'rgb(29,112,186)',fontSize:'32px',marginTop:'-10px'}}>30%</label>
     <label style={{fontWeight:'900',fontSize:'23px',color:'rgb(29,112,186)',marginTop:'-5px'}}>OFF</label>
     </div>
    
     <button className="shopBtn2">SHOP NOW!</button>
   </div>
  </div>
  <div className="cards sec">
    <img src="./images/banner-2.jpg" alt="Product" style={{ width: "100%",height:'100%' }} />

{/*  */}
<div style={{ position: "absolute",top: "5%", left: "4%",}}>
    <div style={{display:'flex',width:'460px',gap:'250px'}}>

<div className="fiftyOff">
        <div style={{display:'flex'}}>
             <label style={{fontSize:'17px',fontWeight:'900'}}>50</label>
        <label style={{paddingTop:'8px'}}>%</label>
        </div>
       <p style={{marginTop:'-7px',paddingLeft:'4px'}}>OFF</p>
    </div>




    <div className="seventyOff">
        <div style={{display:'flex'}}>
             <label style={{fontSize:'12px',}}>70</label>
        <label style={{paddingTop:'5px'}}>%</label>
        </div>
       <p style={{marginTop:'-7px',paddingLeft:'4px'}}>OFF</p>
    </div>

    </div>
  

<div className="dealTxt">


<div className="deall">
    <p>DEAL PROMOS</p>
    <p className="start99">STARTING AT $99</p>

      <button className="shopBtnBt">SHOP NOW!</button>

</div>




 </div>

 <div className="thirtyOff">
   <label>30</label>
   <label>
     %
   </label>
   <p>Off</p>
 </div>
    
   {/* </div> */}
                
                
                
                
                
                
</div>


{/*  */}


  </div>
  <div className="cards">
    <img src="./images/banner-3.jpg" alt="Product" style={{ width: "100%",height:'100%' }} />


<div style={{ position: "absolute",top: "20%", right: "7%",}}>






    <p className="handbag">Handbags</p>
    <p className="start99 again">STARTING AT $99</p>
    
    <button className="shopBtn2 shpbtn3">SHOP NOW!</button>


<div className="fourtyOff">
  <label style={{fontWeight:'900',fontSize:'22px',paddingTop:'8px'}}>40</label>
  <label >%</label>

<p style={{marginTop:'-10px'}}>OFF</p>
</div>


  </div>
  
  
  
              {/* </div> */}








  </div>
</div>



</>



    )
}