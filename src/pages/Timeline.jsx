

import React from 'react';
import "./index.css";

const Timeline = () => {
    return (
        <div className="min-h-screen w-full flex flex-col items-center justify-center gap-10 p-4 bg-gradient-to-br from-black via-red-900 to-red-500 text-white">
            <h1 className="text-5xl font-bold tracking-widest text-center">TIMELINE</h1>

            <div className="flex flex-col md:flex-row md:gap-8 items-center md:items-start">

                <div className="flex md:flex-col items-center gap-4 md:gap-2">
                    <div className="w-48 text-right md:text-center text-lg font-semibold">
                        26 September (Day 1)
                    </div>
                    <div className="h-24 md:h-auto md:w-24 border-l-2 md:border-l-0 md:border-t-2 border-white/50"></div>
                    <div className="flex flex-col gap-4">
                        <div className="timeline-box bg-white/10 p-4 rounded-lg hover:bg-white/20 transition">
                            Slot 1: 9:00 am to 12:30 pm
                        </div>
                        <div className="timeline-box bg-white/10 p-4 rounded-lg hover:bg-white/20 transition">
                            Slot 2: 1:30 pm to 5:00 pm
                        </div>
                    </div>
                </div>


                <div className="h-10 md:hidden"></div>
                <div className="flex md:flex-col items-center gap-4 md:gap-2">
                    <div className="w-48 text-right md:text-center text-lg font-semibold">
                        27 September (Day 2)
                    </div>
                    <div className="h-24 md:h-auto md:w-24 border-l-2 md:border-l-0 md:border-t-2 border-white/50"></div>
                    <div className="flex flex-col gap-4">
                        <div className="timeline-box bg-white/10 p-4 rounded-lg hover:bg-white/20 transition">
                            Slot 1: 9:00 am to 12:30 pm
                        </div>
                        <div className="timeline-box bg-white/10 p-4 rounded-lg hover:bg-white/20 transition">
                            Slot 2: 1:30 pm to 5:00 pm
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Timeline;