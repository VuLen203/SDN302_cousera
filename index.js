// const express = require('express');
import express from 'express'; //khai bao thu vien
import mongose from 'mongoose';

//khai báo biến app gán với express sử dụng thư viện
const app = express();

app.use(express.json()); 

//========connect to database MongoDB========
mongose.connect("mongodb+srv://nguyenvulen2003_db_user:nvl203@cluster0.1mudkqa.mongodb.net/?appName=Cluster0")
.then(() => {
  console.log("Connected to MongoDB successfully");
}).catch((error) => {
  console.error("Error connecting to MongoDB:", error);
})

app.get('/', (request, response) => {
  response.send('Hello World!');
});

//phương thức Create (POST)
app.post('/', (request, response) => {
  const {name, email, password} = request.body;
  console.log(name, email, password);
  response.status(201).send(
    {
      status: 'success',
      message: 'Tài khoản đã được tạo thành công',
      // message: 'Data đã được lưu vào Database',
      // data: {
      //   name,
      //   email,
      //   password
      // }
    }
  );
})

// phuong thuc Update (PUT, PATCH)
app.put('/:id', (request, response) => {
  const { id } = request.params;  //lấy id từ route parameters
  console.log("ID của người dùng update", id);
  //check trong database có id này ko
  //nếu ko có trả về status 404 not found
  if (!id) {
    return response.status(400).send(
      {
        status: 'error',
        message: 'ID không tồn tại hoặc không hợp lệ'
      }
    );
  }else if (isNaN(id)) {
    return response.status(400).send(
      {
        status: 'error',
        message: 'ID phải là một số'
      }
    );
  }
  //tránh hệ thống ko biết ai để update thông tin
  //tránh trường hợp người giống nhau update thông tin
  const {password} = request.body;
  console.log(password);
  response.status(200).send(
    {
      status: 'success',
      message: 'Tài khoản đã được cập nhật thành công',
    }
  );
})

//phương thức Delete (DELETE)
app.delete('/:id', (request, response) => {
  const { id } = request.params;  //lấy id từ route parameters
  console.log("ID của người dùng update", id);
  //check trong database có id này ko
  //nếu ko có trả về status 404 not found
  
  if (!id) {
    return response.status(400).send(
      {
        status: 'error',
        message: 'ID không tồn tại hoặc không hợp lệ'
      }
    );
  }else if (isNaN(id)) {
    return response.status(400).send(
      {
        status: 'error',
        message: 'ID phải là một số'
      }
    );
  }
  response.status(200).send(
    {
      status: 'success',
      message: 'Tài khoản đã được xóa thành công',
    }
  );
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});