from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

battery = robot.battery
robot.screen(BLACK)
robot.text(f"{battery} %", size=7)
robot.wait(2)
robot.image("asleep" if battery < 30 else "happy")
