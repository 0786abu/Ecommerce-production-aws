import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Resend_Email, verifyOTP } from "../redux/action/userAction";

const OTPVerify = () => {
    const {loading,resendloading} = useSelector((state)=>state.Auth)
    const navigate = useNavigate()
    const user = JSON.parse(localStorage.getItem("user"))
    useEffect(() => {
        if (user?.name) {
            navigate("/");
        }
    }, [user, navigate]);
    // States for each OTP input field
    const [value1, setValue1] = useState();
    const [value2, setValue2] = useState();
    const [value3, setValue3] = useState();
    const [value4, setValue4] = useState();
    const [value5, setValue5] = useState();
    const [value6, setValue6] = useState();
    const dispatch = useDispatch()
    const [timeLeft, setTimeLeft] = useState(60);
    // Refs to each input element
    const inputRefs = [
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null),
        useRef(null)
    ];

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        if(!value1 ||!value2 ||!value3 ||!value4 ||!value5 ||!value6) return alert("Please fill all fields"  );
        const opt = `${value1}${value2}${value3}${value4}${value5}${value6}`;
        dispatch(verifyOTP(opt,navigate))
    };

    // Handle input change for each OTP field
    const handleChange = (setter, nextInputRef) => (e) => {
        setter(e.target.value);
        // Move focus to next input if current input is filled
        if (e.target.value && nextInputRef) {
            nextInputRef.current.focus();
        }
    };

    // Handle keydown for backspace (to focus the previous input)
    const handleKeyDown = (index, e) => {
        if (e.key === "Backspace" && !e.target.value && index > 0) {
            inputRefs[index - 1].current.focus(); // Focus previous input if current is empty
        }
    };
    const email = JSON.parse(localStorage.getItem("email"))
    const resendhandle = ()=>{
        dispatch(Resend_Email(email,setTimeLeft))
    }

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
            return () => clearInterval(timer); // Cleanup on unmount or when timeLeft changes
        }
    }, [timeLeft]);

    return (
        <div className="flex justify-center bg-[url('/images/otp.png')] bg-cover bg-center bg-no-repeat items-center min-h-[90vh]">
            <div className="max-w-md max-[450px]:w-full max-[500px]:mx-2 mx-auto text-center backdrop-blur-lg px-4 sm:px-8 py-10 rounded-xl shadow">
                <header className="mb-8">
                    <h1 className="text-2xl font-bold mb-1">Email Verification</h1>
                    <p className="text-[15px] text-slate-500">Enter the 4-digit verification code that was sent to your phone number.</p>
                </header>
                <form id="otp-form" onSubmit={handleSubmit}>
                    <div className="flex items-center justify-center gap-3">
                        <input
                            type="text"
                            name="value1"
                            value={value1}
                            onChange={handleChange(setValue1, inputRefs[1], inputRefs[0])}
                            onKeyDown={(e) => handleKeyDown(0, e)} // Check if backspace is pressed
                            ref={inputRefs[0]}
                            className="md:w-14 w-10 h-10 md:h-14 text-center text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                            pattern="\d*"
                            maxLength={1}
                        />
                        <input
                            type="text"
                            name="value2"
                            value={value2}
                            onChange={handleChange(setValue2, inputRefs[2], inputRefs[0])}
                            onKeyDown={(e) => handleKeyDown(1, e)}
                            ref={inputRefs[1]}
                            className="md:w-14 w-10 h-10 md:h-14 text-center text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                            maxLength={1}
                        />
                        <input
                            type="text"
                            name="value3"
                            value={value3}
                            onChange={handleChange(setValue3, inputRefs[3], inputRefs[1])}
                            onKeyDown={(e) => handleKeyDown(2, e)}
                            ref={inputRefs[2]}
                            className="md:w-14 w-10 h-10 md:h-14 text-center text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                            maxLength={1}
                        />
                        <input
                            type="text"
                            name="value4"
                            value={value4}
                            onChange={handleChange(setValue4, inputRefs[4], inputRefs[2])}
                            onKeyDown={(e) => handleKeyDown(3, e)}
                            ref={inputRefs[3]}
                            className="md:w-14 w-10 h-10 md:h-14 text-center text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                            maxLength={1}
                        />
                        <input
                            type="text"
                            name="value5"
                            value={value5}
                            onChange={handleChange(setValue5, inputRefs[5], inputRefs[3])}
                            onKeyDown={(e) => handleKeyDown(4, e)}
                            ref={inputRefs[4]}
                            className="md:w-14 w-10 h-10 md:h-14 text-center text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                            maxLength={1}
                        />
                        <input
                            type="text"
                            name="value6"
                            value={value6}
                            onChange={handleChange(setValue6, null, inputRefs[4])}  // No next input for last field
                            onKeyDown={(e) => handleKeyDown(5, e)}
                            ref={inputRefs[5]}
                            className="md:w-14 w-10 h-10 md:h-14 text-center text-2xl font-extrabold text-slate-900 bg-slate-100 border border-transparent hover:border-slate-200 appearance-none rounded p-4 outline-none focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                            maxLength={1}
                        />
                    </div>
                    <div className=" flex justify-end items-end my-2">
                       {timeLeft>0 ? (
                        <div className=" flex items-center gap-2">
                        <p>otp expire after :</p>
                       <p>{timeLeft}</p>
                       </div>
                       ):(<p onClick={resendhandle} className="underline cursor-pointer">Resend It{resendloading ? "...":""}</p>)}
                    </div>
                    <div className="max-w-[260px] mx-auto mt-4">
                        <button
                            type="submit"
                            className="w-full inline-flex justify-center whitespace-nowrap rounded-lg bg-indigo-500 px-3.5 py-2.5 text-sm font-medium text-white shadow-sm shadow-indigo-950/10 hover:bg-indigo-600 focus:outline-none focus:ring focus:ring-indigo-300 focus-visible:outline-none focus-visible:ring focus-visible:ring-indigo-300 transition-colors duration-150"
                        >
                           {loading ? "Loading..." : " Verify Account"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default OTPVerify;
