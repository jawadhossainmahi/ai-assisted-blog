import React, { useEffect, useState } from 'react'

const OnThisPage = ({ htmlContent }) => {
    const [headings, setHeadings] = useState([]);
    useEffect(() => {
        const tempdiv = document.createElement("div");
        tempdiv.innerHTML = htmlContent;
        const h2Elements = tempdiv.querySelectorAll("h2");

        const h2Data = Array.from(h2Elements).map(h2 => ({
            text: h2.textContent,
            id: h2.id || h2.getAttribute('id')
        }));

        setHeadings(h2Data);

    }, [htmlContent])
    return (
        <div className="mx-auto rounded shadow">
            <h2 className="text-lg font-semibold">On This Page</h2>
            <ul className="">
                {headings.map((heading, index) => (
                    <li key={index}>
                        <a href={`#${heading.id}`}>{heading.text}</a>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default OnThisPage