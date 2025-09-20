import { useEffect, useState } from "react";
import { useAuth } from "../store/auth";

export const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const { authorizationToken } = useAuth();

  const getAllContactsData = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/admin/contacts", {
        method: "GET",
        headers: {
          Authorization: authorizationToken,
        },
      });

      const data = await response.json();
      console.log("Contacts:", data);

      if (Array.isArray(data)) {
        setContacts(data);
      } else if (data.contacts && Array.isArray(data.contacts)) {
        setContacts(data.contacts);
      } else {
        setContacts([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

    // Delete function inside the component
  const deleteContact = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/admin/contacts/${id}`, {
        method: "DELETE",
        headers: { "Authorization": authorizationToken} ,
      });
      const data = await res.json();
      console.log(data);
      getAllContactsData(); // refresh table
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAllContactsData();
  }, []);

  return (
    <>
      <section className="admin-contacts-section">
        <div className="container">
          <h1>Admin Contacts Data</h1>
        </div>
        <div className="container admin-contacts">
          <table border="1">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Message</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((curContact, index) => {
                return (
                  <tr key={index}>
                    <td>{curContact.username}</td>
                    <td>{curContact.email}</td>
                    <td>{curContact.message}</td>
                    <td>
                     <button onClick={() => deleteContact(curContact._id)}>Delete</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};
