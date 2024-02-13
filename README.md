### Requirments
- **Postgresql >= 16.0**  
- **ruby = 3.2.0**
- **rails >= 7.1.3**
- **node >= 16.18.0**

### Technolgies and utilties
- **React**
- **TypeScript**
- **TailwindCSS**
- **JEST/Rspec**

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

- **Run Tests Rspec/Jest**
  - `rspec .`
  - `yarn test`

## Assumptions
- We can encrypt the csv data transmission by using ssl or encrption on the fronend for best security measures.
- We can add user authentication as well.
- We can add graph/barcharts to display sums by category and the date of weighing process.
- We can add DB level and model level validations for different products related attributes.
- We can add Front-End/Back-End validation to match the csv format to reduce server calls.
- We can even add server side pagination as well to deal with large datasets.
