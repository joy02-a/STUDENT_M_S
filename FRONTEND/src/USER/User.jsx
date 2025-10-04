import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus } from '@fortawesome/free-solid-svg-icons'
import './User.css'
export default function User() {
    return (
        
        <div className='user_container'>
            <form action="">
                <div className='text-white name'>
                    <div className='fnmae'>
                        <label htmlFor="">First_Name</label>
                        <input type="text" name="" id="" className='border-4'/>
                        <p>fname is required</p>
                    </div>
                    <div className='lname'>
                        <label htmlFor="">Last_Name</label>
                        <input type="text" name="" id="" className='border-4'/>
                        <p>lname is required</p>
                    </div>
                </div>

                <div className='user_info'>
                    <label htmlFor="">Email</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">Mobile</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>

                <div className='user_info'>
                    <label htmlFor="">Mobile(optional)</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">Street</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">City</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">Building No</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">Password</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">User_id</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">Gender</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>


                <div className='user_info'>
                    <label htmlFor="">DOB</label>
                    <input type="text" name="" id="" className='border-4'/>
                    <p>email is required</p>
                </div>

               
                <div className='user_info'>
                    <button>Submit</button>
                </div>

            </form>
        </div>
    )
}
