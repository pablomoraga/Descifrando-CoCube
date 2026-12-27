from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

previous = -1
while True:
    x, y, angle = robot.where()
    number = x // 10
    if number != previous:
        previous = number
        robot.screen(WHITE)
        robot.command("[tft:line]", 20, 120, 220, 120, BLACK)
        for level, value in ((0, number // 20), (1, number % 20)):
            base = 110 if level == 0 else 230
            if value == 0:
                if level == 1:
                    robot.command("[tft:circle]", 120, 205, 22, PURPLE, False)
                continue
            yb = base
            for line in range(value // 5):
                robot.command("[tft:rect]", 50, yb - 14, 140, 14, BLUE, True)
                yb -= 20
            xp = 120 - (value % 5 - 1) * 15
            for point in range(value % 5):
                robot.command("[tft:circle]", xp, yb - 10, 9, RED, True)
                xp += 30
    robot.wait(0.3)
