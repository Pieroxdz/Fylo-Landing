interface Props {
    text: string;
    styles?: string
}

const Button = ({ text, styles = "" }: Props) => {
    return (
        <button className={`bg-linear-to-b from-teal-200 to-cyan-500 h-12 rounded-3xl hover:to-teal-200 cursor-pointer ${styles}`}>
            {text}
        </button>
    )
}

export default Button