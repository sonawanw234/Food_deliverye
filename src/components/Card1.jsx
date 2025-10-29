// import React from 'react'
// import image1 from "../assets/image1.avif"
// // import {RideleteBin6Line} from "react-icons/ri"
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { useDispatch } from 'react-redux';
// import { Removeitem } from '../redux/cartSlice';

// // function Card1( {name,image, id, price,qty}) {
// function Card1(id, name, price, image, qty) {
  


//   let dispatch=useDispatch()
//   return (
//     <div className=' w-full h-[120px]  p-2  flex justify-between '>
//         <div className='w-[60%] h-full  flex gap-5'>
//             <div className='w-[60%] h-full overflow-hidden rounded-lg'>
//                 <img src={image} alt="" className='object-cover' />
//             </div>
//             <div className='w-[40%] h-full flex-col gap-3'>
//                <div className='text-lg text-gray-600 font-semibold'>{name}</div> 
//                <div className='w-[110px ] h-[50px] bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400'>
//                 <button className='w-[30%] h-full bg-white flex justify-center items-center'>-</button>
//                 <span className='w-[40%] h-full bg-slate-300 flex justify-center items-center'>{qty}</span>
//                 <button className='w-[30%] h-full bg-white flex justify-center items-center'>+</button>
                
//                </div>
//             </div>
//         </div>
//         <div className='flex flex-col justify-start items-center gap-8'>
//           <span className='text-xl text-green-400 font-semibold'>Rs:{price}</span>
//         <RiDeleteBin6Line className='w-[30px] h-[30px] text-red-400 cursor-pointer' onClick={()=>dispatch(Removeitem(id))}/>


//         </div>
//     </div>
//   )
// }

// export default Card1

// // import React from 'react';
// // import { RiDeleteBin6Line } from "react-icons/ri";
// // import { useDispatch } from 'react-redux';
// // import { Removeitem } from '../redux/cartSlice';

// // function Card1({ id, name, price, image, qty }) {
// //   const dispatch = useDispatch();
// //   // console.log(price);

// //   return (
// //     <div className='w-full h-[120px] p-2 flex justify-between'>
// //       <div className='w-[60%] h-full flex gap-5'>
// //         <div className='w-[60%] h-full overflow-hidden rounded-lg'>
// //           <img src={image} alt={name} className='object-cover w-full h-full' />
// //         </div>

// //         <div className='w-[40%] h-full flex flex-col gap-2 justify-center'>
// //           <div className='text-lg text-gray-600 font-semibold'>{name}</div>

// //           <div className='w-[110px] h-10 bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400'>
// //             <button className='w-[30%] h-full bg-white flex justify-center items-center'>-</button>
// //             <span className='w-[40%] h-full bg-slate-300 flex justify-center items-center'>{qty}</span>
// //             <button className='w-[30%] h-full bg-white flex justify-center items-center'>+</button>
// //           </div>
// //         </div>
// //       </div>

// //       <div className='flex flex-col justify-start items-end gap-4'>
// //         <span className='text-xl text-green-400 font-semibold'>Rs {price}</span>
// //         <div className='text-xl font-bold text-green-500'> Rs:{price}</div>
// //         <RiDeleteBin6Line 
// //           className='w-[30px] h-[30px] text-red-400 cursor-pointer' 
// //           onClick={() => dispatch(Removeitem(id))} 
// //         />
// //       </div>
// //     </div>
// //   );
// // }

// // export default Card1;



import React from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { DecrementQty, IncrementQty, Removeitem } from '../redux/cartSlice';

function Card1({ id, name, price, image, qty }) {
  const dispatch = useDispatch();

  return (
    <div className='w-full h-[120px] p-2 flex justify-between'>
      <div className='w-[60%] h-full flex gap-5'>
        <div className='w-[60%] h-full overflow-hidden rounded-lg'>
          <img src={image} alt={name} className='object-cover w-full h-full' />
        </div>

        <div className='w-[40%] h-full flex flex-col gap-2 justify-center'>
          <div className='text-lg text-gray-600 font-semibold'>{name}</div>

          <div className='w-[110px] h-10 bg-slate-400 flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-green-400'>
            <button className='w-[30%] h-full bg-white flex justify-center items-center'
            onClick={()=>{qty>0?dispatch(DecrementQty(id)):1}}>-</button>
            <span className='w-[40%] h-full bg-slate-300 flex justify-center items-center'>{qty}</span>
            <button className='w-[30%] h-full bg-white flex justify-center items-center' 
            onClick={()=>{dispatch(IncrementQty(id))}}>+</button>
          </div>
        </div>
      </div>

      <div className='flex flex-col justify-start items-end gap-4'>
        <span className='text-xl text-green-400 font-semibold'>Rs {price}</span>
        <RiDeleteBin6Line 
          className='w-[30px] h-[30px] text-red-400 cursor-pointer' 
          onClick={() => dispatch(Removeitem(id))} 
        />
      </div>
    </div>
  );
}

export default Card1;

