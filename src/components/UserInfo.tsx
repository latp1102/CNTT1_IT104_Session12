
export const UserInfo = () => {
    const user = {
        fullName: "Nguyễn Văn A",
        gender: "Nam",
        dateOfBirth: "06/03/2024",
        email: "nva@gmail.com",
        Address: "Thanh Xuân, Hà Nội"
    }
  return (
    <div>
        <h2>Thông tin cá nhân</h2>
        <p>Họ và tên: <b>{user.fullName}</b></p>
        <p>Giới tính: <b>{user.gender}</b></p>
        <p>Ngày sinh: <b>{user.dateOfBirth}</b></p>
        <p>Email: <b>{user.email}</b></p>
        <p>Địa chỉ: <b>{user.Address}</b></p>
    </div>
  )
}
