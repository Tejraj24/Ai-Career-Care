export default function Navbar() {
    return(
        <div className="border-b p-4 flex items-center justify-between" > 
            <div>
                <h1 className="text-xl font-bold">Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
                <input type="text" placeholder="Search..." className="border rounded-md px-3 py-2" />
                <div className="w-10 h-10 rounded-full border flex items-center justify-center">
                    T
                </div>

            </div>
        </div>    

    );
}