import React, { useEffect, useState } from "react";
import { addApi, deleteApi, editApi, getApi } from "./Service/allApi";
import Table from "react-bootstrap/Table";

const Home = () => {
  const [stuData, setStuData] = useState({
    fullName: "",
    phNo: "",
    email: "",
    course: "",
  });

  const [getData, setGetData] = useState([]);

  const [IsEdit, setIsEdit] = useState(false);

  const [editId, setEditId] = useState(null);

  useEffect(() => {
    getClick();
  }, []);

  const getClick = async () => {
    try {
      let apiRespone = await getApi();
      if (apiRespone.status == 200) {
        setGetData(apiRespone.data);
      } else {
        alert("Something went wrong in getting data");
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong in data getting catch ");
    }
  };

  const addClick = async () => {
    try {
      let apiRespone = await addApi(stuData);
      if (apiRespone.status == 201) {
        alert("successfully added");
        getClick();
        setStuData({
          fullName: "",
          phNo: "",
          email: "",
          course: "",
        });
      } else {
        alert("something went wrong in data adding");
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong in data adding catch ");
    }
  };

  const deleteClick = async (id) => {
    try {
      let apiRespone = await deleteApi(id);
      if (apiRespone.status == 200) {
        alert("successfully deleted");
        getClick();
      } else {
        alert("something wrong delete");
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong in data delete catch ");
    }
  };

  const editFn = async () => {
    try {
      let reqBody = {
        fullName: stuData.fullName,
        phNo: stuData.phNo,
        email: stuData.email,
        course: stuData.course,
      };
      let apiRespone = await editApi(editId, reqBody);
      if (apiRespone.status == 200) {
        alert("successfull edited");
        getClick();
        setEditId(null);
        setIsEdit(false);
        setStuData({
          fullName: "",
          phNo: "",
          email: "",
          course: "",
        });
      } else {
        alert("something went wrong in data edit");
      }
    } catch (error) {
      console.log(error);
      alert("something went wrong in data edit catch ");
    }
  };

  const editClick = (editData) => {
    setStuData({
      fullName: editData.fullName,
      phNo: editData.phNo,
      email: editData.email,
      course: editData.course,
    });
    setEditId(editData.id);
    setIsEdit(true);
  };
  return (
    <div >
      <input
        onChange={(e) => setStuData({ ...stuData, fullName: e.target.value })}
        type="text"
        placeholder="fullName"
        value={stuData.fullName}
      />
      <input
        onChange={(e) => setStuData({ ...stuData, phNo: e.target.value })}
        type="text"
        placeholder="phNo"
        value={stuData.phNo}
      />
      <input
        onChange={(e) => setStuData({ ...stuData, email: e.target.value })}
        type="text"
        placeholder="email"
        value={stuData.email}
      />
      <input
        onChange={(e) => setStuData({ ...stuData, course: e.target.value })}
        type="text"
        placeholder="course"
        value={stuData.course}
      />
      {IsEdit ? (
        <button className="btn btn-primary text-white" onClick={editFn}>Edit</button>
      ) : (
        <button className="btn btn-success text-white" onClick={addClick}>Submit</button>
      )}

      {getData.length > 0 ? (
        <div>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th> Name</th>
                <th>Phone No</th>
                <th>email</th>
                <th>Course</th>
              </tr>
            </thead>
            <tbody>
              {getData.map((eachdata) => (
                <tr key={eachdata.id}>
                  <td>{eachdata.fullName}</td>
                  <td>{eachdata.phNo}</td>
                  <td>{eachdata.email}</td>
                  <td>{eachdata.course}</td>
                  <td>
                    <button className="btn btn-dark text-white" onClick={() => editClick(eachdata)}>Edit</button>
                    <button className="btn btn-danger text-white" onClick={() => deleteClick(eachdata.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <h4>no data added</h4>
      )}
    </div>
  );
};

export default Home;
