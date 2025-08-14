import React, { Component } from 'react'

export default class Services extends Component {

     constructor(props){
        super(props)
     }
    render() {
       
        
        return (
            <div className="container">
                <div className="row">
                    <div className="col-12 md-5 text-center">
                        <h1>Services</h1>
                        <p>
                            💼 Services

                            🌐 Web Development – Modern & responsive websites

                            🎨 UI/UX Design – Attractive, user-friendly layouts

                            🛠 Maintenance – Updates & performance fixes

                            📱 Responsive Design – Perfect on all devices

                            🛍 E-Commerce – Online store setup & payment integration
                        </p>
                    </div>
                    <div className="col-md-4 mt-5 text-center">
                        <div className="card">
                            <div className="body">
                                <h4>{this.props.service1}</h4>
                                <h1>Modern Website</h1>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mt-5 text-center">
                        <div className="card">
                            <div className="body">
                                <h4>{this.props.service2}</h4>
                                <h1>App Development</h1>

                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 mt-5 text-center">
                        <div className="card">
                            <div className="body">
                                <h4>{this.props.service3}</h4>
                                <h1>UI/UX</h1>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
