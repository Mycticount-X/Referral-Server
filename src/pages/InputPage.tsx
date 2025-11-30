function InputPage() {
    return (
        <>
            <div className="min-h-screen flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-700">Myctix Archive <br /> Referral Program</h2>
                    
                    <form className="w-full max-w-md p-6 border rounded-xl">
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-medium mb-2" htmlFor="referralCode">
                                Enter Referral Code
                            </label>

                            <input 
                                type="text" 
                                id="referralCode" 
                                name="referralCode"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="e.g KITABALASDIUAS"
                            ></input>
                        </div>

                        <button 
                            type="submit" 
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                        >
                            Submit
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default InputPage