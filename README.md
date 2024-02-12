### Requirments
- **Postgreql >= 16.0**  
- **ruby = 3.2.0**
- **rails >= 7.1.3**
- **node >= 16.18.0**

### Steps to setup development environment
- **Clone rep or download the zipo**

- **Install Dependencies**  
  - First make sure you are running `ruby 3.2.0`   
  `bundle install` 
  - Install yarn dependencies  
  `yarn`

- **Setup Database**  
  - Create  DataBase using `rails db:create`   
  - Run migrations `rails db:migrate`  

- **Run Server**  
  `./bin/dev` your application should be running on http://127.0.0.1:3000

## Assumptions
- s