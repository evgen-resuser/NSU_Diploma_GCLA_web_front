import { Upload, Button } from 'antd';
import type { UploadProps } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import styles from './ImageControls.module.scss';
import type {FileObject} from "@scripts/fileUtils";

export default function ImageControls({ infoSetter }: {infoSetter: <K extends keyof FileObject>(key: K, value: FileObject[K]) => void}) {

    const props: UploadProps = {
        beforeUpload: (file) => {
            infoSetter("img", file);
            return false;
        },
        multiple: false,
    };

    return (
        <div className={styles.imageControlsContainer}>
            <Upload {...props}>
                <Button icon={<UploadOutlined />}>Pick an image...</Button>
            </Upload>
        </div>
    );
}
