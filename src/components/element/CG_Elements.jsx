import "./CG_Elements.css";

export const CGH2 = ({innerText, dark, alignLeft}) => {
    return <h2 className={dark ? "cg-h2-dark" : "cg-h2-light"} style={alignLeft ? {textAlign: 'left'} : {textAlign: 'center'}}>{innerText}</h2>
}