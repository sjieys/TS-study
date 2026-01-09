import React from 'react';
interface User {
    id: number,
    name: string,
    phoneNumber: string,
}

const user1 : User = {
    id: 20241695,
    name: "이원영",
    phoneNumber: "010-1234-5678"
};

const user2 : User = {
    id: 20241694,
    name: "이웅재",
    phoneNumber: "010-5678-1234"
};

const Users: User[] = [user1, user2];

const Profile = ({type} : {type: number}) => {
    let userId = 0;
    if(type === 1) {
        userId = 20241694;
    } else {
        userId = 20241695;
    }
    const user = Users.find(u => u.id === userId);
    if(!user) return (<div>해당 유저를 찾을 수 없습니다</div>);
    return (
            <div>
                <h5>유저의 학번: {user.id}</h5>
                <h5>유저의 이름: {user.name}</h5>
                <h5>유저의 전화번호: {user.phoneNumber}</h5>
            </div>
        );
}

export default Profile;