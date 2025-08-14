import React, { Component } from 'react'

export default class Contact extends Component {

    constructor(props) {
        super(props);
        this.state = {
            phone: "123-456-7890",
            address: "Pune,Maharashtra"
        };
    }
    render() {
        return (
            <div className="container">
                <div className="row">
                    <div className="col-12 md-5 text-center">
                        <h1>Contact Me</h1>
                        <p>
                            📞 Contact Me

                            I’d love to hear from you! Whether it’s a project idea, collaboration, or just a friendly hello, feel free to reach out.

                            📧 Email: abc@example.com


                        </p>
                    </div>

                    <div className="col-md-12 text-center mt-5 p-5">
                        <div className="card">
                            <h2 className='p-3'>Phone Number is :{this.state.phone}</h2>
                            <h2 className='p-3'>Address is :{this.state.address}</h2>
                        </div>

                    </div>
                </div>
            </div>
        )
    }
}

