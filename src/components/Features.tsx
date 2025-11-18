interface Feature {
    title: string,
    description: string,
    iconURL: string
}

const features: Feature[] = [
    {
        title: "Access your files, anywhere",
        description: "The ability to use a smartphone, tablet, or computer to access your account means your files follow you everywhere.",
        iconURL: '/icon-access-anywhere.svg'
    },
    {
        title: "Security you can trust",
        description: "2-factor authentication and user-controlled encryption are just a couple of the security features we allow to help secure your files.",
        iconURL: "/icon-security.svg"
    },
    {
        title: "Real-time collaboration",
        description: "Securely share files and folders with friends, family and colleagues for live collaboration. No email attachments required.",
        iconURL: "/icon-collaboration.svg"
    },
    {
        title: "Store any type of file",
        description: "Whether you're sharing holidays photos or work documents, Fylo has you covered allowing for all file types to be securely stored and shared.",
        iconURL: "/icon-any-file.svg"
    },
]

const Features = () => {
    return (
        <>
            <section id="features" >
                <div className="features_wrapper">
                    <div className="flex flex-col gap-20 mt-[140px]">
                        {
                            features.map(({ title, description, iconURL }: Feature) => (
                                <div className="flex flex-col items-center text-center">
                                    <img src={iconURL} alt={title} />
                                    <div>
                                        <h3 className="font-bold mb-2">{title}</h3>
                                        <p>{description}</p>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </section>
        </>
    )
}

export default Features