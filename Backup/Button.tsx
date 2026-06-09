

type ButtonType = {
    name: string
    className: string
    disabled: boolean
    onClick: () => void
}

export const Button = (props: ButtonType) => {
    return <div>
        <button onClick={props.onClick}
                className={props.className}
                disabled={props.disabled}>
            {props.name}
        </button>
    </div>
}