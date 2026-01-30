import { useState } from "react";
import axios from "axios";

function GroupOrder() {
  const [groupCode, setGroupCode] = useState("");
  const [group, setGroup] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  const createGroup = async () => {
    const res = await axios.post("http://localhost:5000/api/group/create", {
      userId: user.id
    });
    setGroup(res.data);
    alert("Group Code: " + res.data.groupCode);
  };

  const joinGroup = async () => {
    const res = await axios.post("http://localhost:5000/api/group/join", {
      groupCode,
      userId: user.id
    });
    setGroup(res.data);
  };

  return (
    <div className="page">
      <h2>Group Ordering</h2>

      <div className="card">
        <button onClick={createGroup}>Create Group</button>
        <input placeholder="Enter Code" onChange={(e) => setGroupCode(e.target.value)} />
        <button onClick={joinGroup}>Join Group</button>
      </div>

      {group && (
        <div className="card">
          <h3>Group: {group.groupCode}</h3>
          <p>Members: {group.members.length}</p>
        </div>
      )}
    </div>
  );
}

export default GroupOrder;
