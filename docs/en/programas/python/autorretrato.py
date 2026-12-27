from cocube_taller import *

robot = Robot("QCQ")        # your robot's letters

robot.screen(BLUE)
robot.command("[tft:circle]", 75, 95, 34, WHITE)
robot.command("[tft:circle]", 165, 95, 34, WHITE)
robot.command("[tft:circle]", 82, 100, 14, BLACK)
robot.command("[tft:circle]", 158, 100, 14, BLACK)
robot.command("[tft:rect]", 70, 165, 100, 22, RED)
