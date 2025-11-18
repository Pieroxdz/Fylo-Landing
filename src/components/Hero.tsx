import Button from "./Button"

const Hero = () => {
    return (
        <>
            <section id="hero" className="bg-navy-850">
                <div className="hero_wrapper mt-12">
                    <div className="">
                        <div className="relative h-[420px]">
                            <img
                                className="relative bottom-3 z-10  "
                                src="/illustration-intro.png"
                                alt="intro illustration" />
                            <img
                                className="absolute bottom-[71px] left-0"
                                src="/bg-curvy-mobile.svg"
                                alt="bg-curvy-mobile" />
                        </div>
                        <div className="bg-navy-900 -mt-20 relative z-10">
                            <h1 className="text-center text-2xl font-Raleway font-bold px-2">All your files in one secure location, accessible anywhere.</h1>
                            <p className="text-center text-sm mt-6 px-4" >Fylo Stores all your must important files in one secure location. Access the, wherever you need, share and collaborate with friends family, and co-workers</p>

                            <div className="text-center mt-6 mb-10">
                                <Button text="Get Started" styles="w-[240px]" />
                            </div>
                        </div>
                    </div>
                </div>

            </section>
        </>
    )
}

export default Hero