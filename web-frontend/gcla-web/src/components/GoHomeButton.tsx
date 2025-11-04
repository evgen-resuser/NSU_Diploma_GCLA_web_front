import {LeftOutlined} from "@ant-design/icons";
import {Button} from "antd";
import {useNavigate} from "react-router-dom";

export default function GoHomeButton() {
    const navigate = useNavigate();

    return (
        <Button
            onClick={() => navigate("/")}
            style={{width: 80, margin: "auto"}}
        >
            <LeftOutlined />
            <span>Back</span>
        </Button>
    );
}