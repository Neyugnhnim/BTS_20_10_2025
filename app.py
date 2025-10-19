from flask import Flask, render_template
import random


app = Flask(__name__)


# LAST_NAMES = [
#     "Nguyễn", "Trần", "Lê", "Phạm", "Hoàng", "Huỳnh", "Phan", "Vũ",
#     "Võ", "Đặng", "Bùi", "Đỗ", "Hồ", "Ngô", "Dương", "Đinh", "Trương"
# ]

# MIDDLE_NAMES = [
#     "Thị", "Ngọc", "Kim", "Minh", "Thu", "Phương", "Thanh", "Quỳnh"
# ]

FEMALE_GIVEN_NAMES = [
    "Hạnh", "Huyền", "Nguyệt", "Yên", "Thảo", "Trang", "Ngọc", "Trinh", "Như", "Linh",
    "Phương", "Ngân", "Ly", "MAng", "Ty Huỳnh", "Thảo13", "Uyên", "Nhi", "MaiAnh", "Vân",
    "Thương", "Quyy","HNgọc"
]

WISH_TEMPLATES = [
    "Chúc {name} 20/10 thật rực rỡ, luôn xinh đẹp và hạnh phúc!",
    "Chúc {name} luôn mỉm cười, thành công trong mọi ước mơ!",
    "20/10 an nhiên, bình an và tràn ngập yêu thương đến {name}!",
    "Mong {name} mỗi ngày đều đầy năng lượng tích cực và niềm vui!",
    "Chúc {name} luôn khỏe mạnh, rực rỡ như đóa hoa!",
    "Chúc {name} được yêu thương, trân trọng và tỏa sáng mỗi ngày!",
    "Chúc {name} đạt được mọi mục tiêu và luôn tự tin!",
    "Chúc {name} 20/10 thật ý nghĩa bên gia đình và bạn bè!",
    "Gửi đến {name} những điều tốt đẹp nhất hôm nay và mãi sau!",
    "Chúc {name} luôn rạng rỡ, duyên dáng và hạnh phúc trọn vẹn!",
    "Mong {name} gặp nhiều may mắn, bình an và yêu đời!",
    "Chúc {name} luôn tỏa sáng với trái tim ấm áp!",
    "Chúc {name} thật nhiều sức khỏe và niềm vui bất tận!",
    "20/10 tràn đầy yêu thương và quà xinh cho {name}!",
    "Chúc {name} ngày càng xinh đẹp, tài giỏi và hạnh phúc!",
    "Chúc {name} luôn được bao bọc bởi bình an và nụ cười!",
    "Mong {name} gặt hái thành công và tận hưởng cuộc sống!",
    "Chúc {name} an yên, hạnh phúc và luôn là chính mình!",
    "Chúc {name} nhận được thật nhiều điều ngọt ngào hôm nay!",
    "Chúc {name} 20/10 ngập tràn hoa và lời chúc đẹp!",
    "Chúc {name} vạn sự như ý, sự nghiệp thăng hoa!",
    "Mong {name} luôn mạnh mẽ, dịu dàng và đáng yêu!",
    "Chúc {name} cười thật tươi mỗi sớm mai!",
    "Chúc {name} luôn gặp quý nhân và điều lành!",
    "Chúc {name} ngày mới rạng rỡ, trái tim ấm áp!",
]


def generate_random_name() -> str:
    # last = random.choice(LAST_NAMES)
    # mid = random.choice(MIDDLE_NAMES)
    given = random.choice(FEMALE_GIVEN_NAMES)
    return f"{given}"


def generate_messages(count: int = 23) -> list[str]:
    names: set[str] = set()
    # Ensure unique names up to available variety
    while len(names) < count:
        names.add(generate_random_name())
    names_list = list(names)
    random.shuffle(names_list)

    messages: list[str] = []
    for i in range(count):
        name = names_list[i]
        template = random.choice(WISH_TEMPLATES)
        messages.append(template.format(name=name))
    return messages


@app.route("/")
def index():
    messages = generate_messages(23)
    return render_template("index.html", messages=messages)


if __name__ == "__main__":
    # For local development; in production use gunicorn via Procfile
    app.run(host="0.0.0.0", port=5000, debug=True)


