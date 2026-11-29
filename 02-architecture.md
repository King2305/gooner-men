###### 

1. ###### Use a modular monolith architecture

###### 

###### &#x20;> **REASON**

###### &#x20;  **Modular monolith is a system that divides the application to smaller sections,** 

###### &#x20;  **.Admin panel**

###### &#x20;  **.Operation layer**

###### &#x20;  **.data and integrations**

###### &#x20;  **.payment sections etc**



|**REASON**|DESCRIPTION|
|-|-|
|Easy to maintain|We can work on a separate module without interfering with the other modules|
|Organized Structures|Each module has its own responsibility, making the code easy to understand |
|Easy to develop|We can build the entire food delivery system as one application instead of creating separate applications|





###### 2\. Give the database decision and how you plan to host it.

###### 

###### &#x20;> I will choose MYSQL. 

###### &#x20;  . it helps to keep information organized 

###### 

###### 2.1) I would host MYSQL database on a cloud server, using a provider such as AWS and DigitalOcean

###### &#x20;     . I create the MySQL database

###### &#x20;     . I keep it on a cloud server

###### &#x20;     . BU Delivery service connects to it through a secure connection 

###### &#x20;     . Authorized staffs can access the information by their roles

###### &#x20;     . I set up automatic backups to protect BU Delivery information

###### 

###### 3\.  **Decide what to buy and what to build.**	

&#x09;

|**WHAT TO BUY**|**WHAT TO BUILD**|
|-|-|
|1) Domain name: to give the system a web address|Food menu: Displays available meals and prices|
|2) Cloud hosting: to keep the application available online|Admin dashboard: Allows the owner to manage an entire page|
|3) SMS/Email service: To send orders comfirmation and notification|Shopping cart: Allows customers to select different meals|



