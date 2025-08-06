import './roomCss.css'

const Room: React.FunctionComponent = () => {
    return (
        <div className="wall">
            <div className="posters">
                <div className="poster-container poster1">
                    <p className="content">"THE IMPEDIMENT TO ACTION ADVANCES ACTION;
                        WHAT STANDS IN THE WAY STAYS IN THE WAY"
                    </p>
                    <p className="writer">-marcus aurelius-
                    </p>
                </div>
                <div className="poster-container poster2">
                    <p className="content">"THE IMPEDIMENT TO ACTION ADVANCES ACTION;
                        WHAT STANDS IN THE WAY STAYS IN THE WAY"
                    </p>
                    <p className="writer">-marcus aurelius-
                    </p>
                </div>
            </div>
            <div className="sticky-notes">
                <div className="sticky-note-container">
                    <div className="sticky-note">

                        <p className="content-note">
                            sport 4pm
                            meeting for tomorrow
                            code 8pm
                        </p>

                    </div>
                    <div className="sticky-note-shadow">

                    </div>
                </div>

            </div>
            <div className="monitor-pc">

            </div>
        </div>

    )
}
export default Room