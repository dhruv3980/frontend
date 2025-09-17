import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useDoctorscontext } from '../context/Appcontext';
import { use } from 'react';
import { assets } from '../assets/assets';
import RelatedDoctors from '../components/RelatedDoctors';

const Appoitment = () => {
  const {docID} = useParams();
  const {doctors} = useDoctorscontext();

  const[docinfo, setdocinfo] = useState();
  const[docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');
  const dayOfWeak = ['SUN', "MON", "TUE", "WED", "THU", "FRI", "SAT"]


  const fetchdata = async()=>{
    const data = await doctors.find((doc)=>doc._id==docID)
    setdocinfo(data);
    
  }

  const getAvailableSlots = ()=>{
    setDocSlots([]);

    // getting currentdate 
    const today= new Date();

    for(let i =0; i<7; i++){
      let currentdate = new Date(today);
      currentdate.setDate(today.getDate()+i);

      //setting endtime of the date with index
      let endTime = new Date();
      
      endTime.setDate(today.getDate()+i);
      endTime.setHours(21,0,0,0);

      if(today.getDate()==currentdate.getDate()){
        currentdate.setHours(currentdate.getHours()>10? currentdate.getHours()+1:10)

        currentdate.setMinutes(currentdate.getMinutes()>30?30:0)
      }
      else{
        currentdate.setHours(10);
        currentdate.setMinutes(0)
      }

      let timeslots = [];
      while(currentdate<endTime){
        let formattedTime = currentdate.toLocaleTimeString([],{hour:'2-digit', minute:'2-digit'} )

        // add slot to array
        timeslots.push({
          datetime:new Date(currentdate),
          time:formattedTime
        })

        // increment time by 30 minutes
        currentdate.setMinutes(currentdate.getMinutes()+30)
      }

      setDocSlots(prev=> ([...prev, timeslots]))

    }
  }
 
  useEffect(()=>{
    fetchdata()

  }, [docID, doctors])


  useEffect(()=>{
    getAvailableSlots()
  }, [docinfo])

  useEffect(()=>{
    console.log(docSlots);
  }, [docSlots])
  


  
  return docinfo && (
    <div>

      <div className='flex flex-col sm:flex-row gap-4'>
                        
            <div>
              <img className='bg-[#5f6FFF] w-full sm:max-w-72 rounded-lg' src={docinfo.image} alt="" />
            </div>
                         
            <div className='border border-gray-600 rounded p-8 py-7 bg-white mx-2 sm:w-full'>

                <p className='flex items-center gap-3 text-gray-900 text-2xl font-medium'>{docinfo.name} <img src={assets.verified_icon} /></p>

                <div >

                
                    <p>{docinfo.degree} - {docinfo.speciality}  <button className='py-0.5 mt-2 px-2 border text-5xs rounded-full'>{docinfo.experience}</button> </p>
                    
                </div>

                <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>About <img src={assets.info_icon} alt="" /></p>
                <p className='text-sm text-gray-500 max-w-[700px] mt-1'
                >{docinfo.about}</p>

                <div className='text-gray-600 font-bold mt-4'><p>Appoitment fee -${docinfo.fees}</p></div>

                

            </div>
         
      </div>


      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking Slots</p>
          <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
            {
            docSlots.length && docSlots.map((item, index)=>(
              <div onClick={()=> setSlotIndex(index)} className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${
                    slotIndex === index ? "bg-[#5f6FFF] text-white" : "border border-gray-200"
                }`}key={index}>
                  <p>{item[0] && dayOfWeak[item[0].datetime.getDay()]}</p>
                  <p>{item[0] && item[0].datetime.getDate()}</p>
              </div>))
            }
          </div>

          <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4 '>
          {docSlots.length && docSlots[slotIndex].map((item,index)=>(
            <p onClick={()=>setSlotTime(item.time)} className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time==slotTime? 'text-white bg-[#5f6FFF]':'text-gray-400 border border-gray-300'}`} key={index}>{item.time.toLowerCase()}</p>
          )) }
        </div>

        <button className='bg-[#5f6FFF] text-white text-sm font-light px-14 py-3 rounded-full my-6'>Book an appoitment</button>
      </div>

      {/**------related doctors component------ */}
      <RelatedDoctors docid = {docID} speciality= {docinfo.speciality}/>

      
    </div>
  )
}

export default Appoitment
