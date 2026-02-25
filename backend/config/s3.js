import { S3Client, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

//S3 Client
const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
});

export const S3_BUCKET = process.env.AWS_S3_BUCKET;

//Delete a file from S3
export const deleteFromS3 = async (fileUrl) => {
    if (!fileUrl) return;
    try {
        // Handle cases where fileUrl might not be a full URL
        let key;
        try {
            const url = new URL(fileUrl);
            key = url.pathname.startsWith("/") ? url.pathname.slice(1) : url.pathname;
        } catch (e) {
            // If it's not a URL, assume it's the key itself
            key = fileUrl;
        }

        await s3.send(
            new DeleteObjectCommand({ Bucket: S3_BUCKET, Key: key })
        );
    } catch (error) {
        console.error("S3 delete error:", error.message);
    }
};

//Generate Presigned POST Data
export const getPresignedPostData = async (key, fileType) => {
    try {

        const { url, fields } = await createPresignedPost(s3, {
            Bucket: S3_BUCKET,
            Key: key,
            Conditions: [
                ["content-length-range", 0, 5242880], // up to 5MB
                ["starts-with", "$Content-Type", ""],
            ],
            Fields: {
                "Content-Type": fileType,
            },
            Expires: 3600, // 1 hour
        });
        console.log(url)

        return { url, fields };
    } catch (error) {
        console.error("Error generating presigned post data:", error.message);
        throw error;
    }
};


