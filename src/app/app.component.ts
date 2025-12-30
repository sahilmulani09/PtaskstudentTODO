import { Component } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  
companies = [
    {
      companyName: "Google",
      mobileNo: "+1-650-253-0000",
      email: "support@google.com",
      img: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
      content: "Google is a global technology company specializing in search engines, cloud computing, AI, and online advertising."
    },
    {
      companyName: "Microsoft",
      mobileNo: "+1-425-882-8080",
      email: "support@microsoft.com",
      img: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
      content: "Microsoft develops software products like Windows, Office, Azure cloud services, and enterprise solutions."
    },
    {
      companyName: "Amazon",
      mobileNo: "+1-206-266-1000",
      email: "support@amazon.com",
      img: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
      content: "Amazon is an e-commerce and cloud computing company known for online shopping and AWS cloud services."
    },
    {
      companyName: "Apple",
      mobileNo: "+1-408-996-1010",
      email: "support@apple.com",
      img: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
      content: "Apple designs premium consumer electronics like iPhone, iPad, MacBooks, and develops iOS and macOS."
    }
  
  ];

}

